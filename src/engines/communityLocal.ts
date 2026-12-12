import type {
  CommunityQuestionDraft,
  Grade,
  LocalDuelMatch,
  LocalDuelParticipant,
  LocalQAAnswer,
  LocalQAItem,
  OptionKey,
  Question,
  SubjectId,
  Track,
} from '../types';
import { getAllItems, getItem, putItem, putMany } from '../storage/indexedDb';
import {
  calculateExamScore,
  createSeededRng,
  generateSarmalExam,
  seededShuffle,
  type GeneratedExam,
} from './examGenerator';

const ALL_OPTION_KEYS: readonly OptionKey[] = ['A', 'B', 'C', 'D', 'E'] as const;

// ---------------------------------------------------------------------------
// UTF-8 safe URL-friendly Base64 helpers (Node + Browser compatible)
// ---------------------------------------------------------------------------

const BASE64_ALPHABET =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

function bytesToBase64(bytes: Uint8Array): string {
  if (typeof btoa === 'function') {
    let binary = '';
    for (let i = 0; i < bytes.length; i += 1) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  }
  let output = '';
  for (let i = 0; i < bytes.length; i += 3) {
    const b0 = bytes[i];
    const b1 = i + 1 < bytes.length ? bytes[i + 1] : 0;
    const b2 = i + 2 < bytes.length ? bytes[i + 2] : 0;
    const triplet = (b0 << 16) | (b1 << 8) | b2;
    output += BASE64_ALPHABET[(triplet >> 18) & 63];
    output += BASE64_ALPHABET[(triplet >> 12) & 63];
    output += i + 1 < bytes.length ? BASE64_ALPHABET[(triplet >> 6) & 63] : '=';
    output += i + 2 < bytes.length ? BASE64_ALPHABET[triplet & 63] : '=';
  }
  return output;
}

function base64ToBytes(padded: string): Uint8Array {
  if (typeof atob === 'function') {
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }
  const clean = padded.replace(/=+$/, '');
  const out: number[] = [];
  for (let i = 0; i < clean.length; i += 4) {
    const c0 = BASE64_ALPHABET.indexOf(clean[i]);
    const c1 = BASE64_ALPHABET.indexOf(clean[i + 1]);
    const c2 = i + 2 < clean.length ? BASE64_ALPHABET.indexOf(clean[i + 2]) : -1;
    const c3 = i + 3 < clean.length ? BASE64_ALPHABET.indexOf(clean[i + 3]) : -1;
    out.push(((c0 << 2) | (c1 >> 4)) & 255);
    if (c2 !== -1) out.push((((c1 & 15) << 4) | (c2 >> 2)) & 255);
    if (c3 !== -1) out.push((((c2 & 3) << 6) | c3) & 255);
  }
  return new Uint8Array(out);
}

function encodeBase64Url(input: string): string {
  const bytes = new TextEncoder().encode(input);
  return bytesToBase64(bytes)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');
}

function decodeBase64Url(encoded: string): string {
  const normalized = encoded.replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (normalized.length % 4)) % 4;
  const padded = normalized + '='.repeat(padLen);
  return new TextDecoder().decode(base64ToBytes(padded));
}

function hashStringToSeed(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

// ---------------------------------------------------------------------------
// 1. Community Question Studio
// ---------------------------------------------------------------------------

export interface CommunityQuestionValidation {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

function hasBalancedLatexDelimiters(text: string): boolean {
  // Strip escaped \$ first
  const clean = text.replace(/\\\$/g, '');
  const withoutBlocks = clean.replace(/\$\$[\s\S]*?\$\$/g, '');
  if (withoutBlocks.includes('$$')) return false;
  const inlineCount = (withoutBlocks.match(/\$/g) ?? []).length;
  return inlineCount % 2 === 0;
}

export function validateCommunityQuestion(
  question: Partial<Question>
): CommunityQuestionValidation {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!question.grade || ![9, 10, 11].includes(question.grade)) {
    errors.push('Sınıf seviyesi 9, 10 veya 11 olmalıdır.');
  }
  if (!question.subjectId) {
    errors.push('Ders kimliği (subjectId) zorunludur.');
  }
  if (!question.unitId || !question.topicId) {
    errors.push('Ünite ve konu kimliği zorunludur.');
  }
  if (!question.kazanimCode || question.kazanimCode.trim().length < 2) {
    errors.push('Geçerli bir MEB kazanım kodu girilmelidir.');
  }
  if (!question.stem || question.stem.trim().length < 10) {
    errors.push('Soru kökü en az 10 karakter olmalıdır.');
  } else if (!hasBalancedLatexDelimiters(question.stem)) {
    errors.push('Soru kökündeki LaTeX $ ayraçları dengesiz.');
  }

  const validSubjects: readonly SubjectId[] = [
    'matematik',
    'fizik',
    'kimya',
    'biyoloji',
    'edebiyat',
    'tarih',
    'cografya',
    'felsefe',
    'ingilizce',
    'din_kulturu',
  ];
  if (question.subjectId && !validSubjects.includes(question.subjectId)) {
    errors.push('Bu platform yalnızca Anadolu ve Fen Lisesi derslerini kapsar.');
  }

  if (!Array.isArray(question.options) || question.options.length !== 5) {
    errors.push('Soruda A, B, C, D ve E olmak üzere tam 5 seçenek bulunmalıdır.');
  } else {
    const keys = new Set(question.options.map((o) => o.key));
    for (const k of ALL_OPTION_KEYS) {
      if (!keys.has(k)) {
        errors.push(`${k} seçeneği eksik.`);
      }
    }
    for (const opt of question.options) {
      if (!opt.text || opt.text.trim().length === 0) {
        errors.push(`${opt.key} seçeneğinin metni boş olamaz.`);
      } else if (!hasBalancedLatexDelimiters(opt.text)) {
        errors.push(`${opt.key} seçeneğindeki LaTeX $ ayraçları dengesiz.`);
      }
    }
  }

  if (!question.correctKey || !ALL_OPTION_KEYS.includes(question.correctKey)) {
    errors.push('Doğru cevap A-E arasında geçerli bir şık olmalıdır.');
  }

  if (!Array.isArray(question.solutionSteps) || question.solutionSteps.length === 0) {
    errors.push('En az bir çözüm adımı eklenmelidir.');
  } else if (question.solutionSteps.some((s) => !hasBalancedLatexDelimiters(s))) {
    errors.push('Çözüm adımlarındaki LaTeX $ ayraçları dengesiz.');
  }

  if (!question.hint) {
    warnings.push('Öğrenciler için kısa bir ipucu (hint) eklemeniz önerilir.');
  }

  return { valid: errors.length === 0, errors, warnings };
}

export async function createCommunityQuestionDraft(
  question: Question,
  authorHandle: string,
  notes?: string,
  now: Date = new Date()
): Promise<CommunityQuestionDraft> {
  const validation = validateCommunityQuestion(question);
  const iso = now.toISOString();
  const normalizedQuestion: Question = {
    ...question,
    source: 'community',
  };

  const draft: CommunityQuestionDraft = {
    id: `draft_${normalizedQuestion.id}_${now.getTime()}`,
    question: normalizedQuestion,
    authorHandle: authorHandle.trim() || 'anonim',
    status: validation.valid ? 'validated' : 'draft',
    upvotes: 0,
    flags: 0,
    createdAt: iso,
    updatedAt: iso,
    notes,
  };

  return putItem('userQuestions', draft);
}

export async function upvoteCommunityDraft(
  draftId: string
): Promise<CommunityQuestionDraft | undefined> {
  const existing = await getItem('userQuestions', draftId);
  if (!existing) return undefined;
  return putItem('userQuestions', {
    ...existing,
    upvotes: existing.upvotes + 1,
    updatedAt: new Date().toISOString(),
  });
}

export async function flagCommunityDraft(
  draftId: string
): Promise<CommunityQuestionDraft | undefined> {
  const existing = await getItem('userQuestions', draftId);
  if (!existing) return undefined;
  return putItem('userQuestions', {
    ...existing,
    flags: existing.flags + 1,
    updatedAt: new Date().toISOString(),
  });
}

export interface GitHubPrExport {
  suggestedPath: string;
  json: string;
  markdown: string;
}

export function exportDraftAsGitHubPR(
  draft: CommunityQuestionDraft
): GitHubPrExport {
  const q = draft.question;
  const suggestedPath = `src/data/curriculum/grade${q.grade}/${q.subjectId}.ts`;
  const json = JSON.stringify(q, null, 2);

  const markdown = [
    `### Yeni Topluluk Sorusu (${q.grade}. Sınıf · ${q.subjectId})`,
    '',
    `- **Katkıda Bulunan:** @${draft.authorHandle}`,
    `- **Kazanım Kodu:** \`${q.kazanimCode}\``,
    `- **Zorluk:** \`${q.difficulty}\``,
    `- **Hedef Dosya:** \`${suggestedPath}\``,
    '',
    '#### Soru Önizleme',
    q.stem,
    '',
    ...q.options.map((o) => `- **${o.key})** ${o.text}`),
    '',
    `**Doğru Cevap:** ${q.correctKey}`,
    '',
    '#### JSON Kaydı',
    '```json',
    json,
    '```',
  ].join('\n');

  return { suggestedPath, json, markdown };
}

// ---------------------------------------------------------------------------
// 2. Weekly Simultaneous Exam (Deterministic ISO Week Seed + Percentile Curve)
// ---------------------------------------------------------------------------

export interface IsoWeekInfo {
  year: number;
  week: number;
  key: string;
  seed: number;
}

export function getIsoWeekInfo(date: Date = new Date()): IsoWeekInfo {
  const utc = new Date(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate())
  );
  const dayNum = utc.getUTCDay() || 7;
  utc.setUTCDate(utc.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(utc.getUTCFullYear(), 0, 1));
  const week = Math.ceil(
    ((utc.getTime() - yearStart.getTime()) / 86_400_000 + 1) / 7
  );
  const year = utc.getUTCFullYear();
  const weekStr = String(week).padStart(2, '0');
  const key = `${year}-W${weekStr}`;
  const seed = hashStringToSeed(`online-dershane-weekly-${key}`);
  return { year, week, key, seed };
}

export interface WeeklyExamBundle {
  weekInfo: IsoWeekInfo;
  exam: GeneratedExam;
}

export function generateWeeklyExam(
  pool: Question[],
  grade: Grade,
  options?: { track?: Track; questionCount?: number; date?: Date }
): WeeklyExamBundle {
  const weekInfo = getIsoWeekInfo(options?.date);
  const gradeSeed = hashStringToSeed(
    `${weekInfo.key}-g${grade}-${options?.track ?? 'ortak'}`
  );
  const generated = generateSarmalExam(pool, {
    grade,
    track: options?.track ?? 'ortak',
    questionCount: options?.questionCount ?? 20,
    seed: gradeSeed,
    scoringMode: 'yks_net',
    title: `${weekInfo.key} Haftalık Türkiye Geneli Denemesi (${grade}. Sınıf)`,
  });

  generated.config.mode = 'weekly';
  return { weekInfo, exam: generated };
}

export interface WeeklyPercentileResult {
  weekKey: string;
  net: number;
  maxNet: number;
  percentile: number;
  estimatedRank: number;
  simulatedParticipants: number;
  medianNet: number;
}

function erfApprox(x: number): number {
  const sign = x >= 0 ? 1 : -1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const y =
    1 -
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) *
      t +
      0.254829592) *
      t *
      Math.exp(-ax * ax));
  return sign * y;
}

function normalCdf(z: number): number {
  return 0.5 * (1 + erfApprox(z / Math.SQRT2));
}

export function estimateWeeklyPercentile(
  net: number,
  maxNet: number,
  weekInfo: IsoWeekInfo
): WeeklyPercentileResult {
  const safeMax = Math.max(1, maxNet);
  const rng = createSeededRng(weekInfo.seed);
  const simulatedParticipants = 2500 + Math.floor(rng() * 7500);
  const medianRatio = 0.48 + rng() * 0.1;
  const meanNet = safeMax * medianRatio;
  const stdDev = Math.max(1, safeMax * 0.18);
  const z = (net - meanNet) / stdDev;
  const percentile = Math.round(
    Math.min(99.9, Math.max(0.1, normalCdf(z) * 100)) * 10
  ) / 10;
  const estimatedRank = Math.max(
    1,
    Math.round(simulatedParticipants * (1 - percentile / 100))
  );

  return {
    weekKey: weekInfo.key,
    net,
    maxNet: safeMax,
    percentile,
    estimatedRank,
    simulatedParticipants,
    medianNet: Math.round(meanNet * 100) / 100,
  };
}

export interface WeeklyResultSharePayload {
  weekKey: string;
  grade: Grade;
  playerName: string;
  net: number;
  correct: number;
  wrong: number;
  blank: number;
  totalTimeMs: number;
}

export function encodeWeeklyResultCode(payload: WeeklyResultSharePayload): string {
  return `WEEKLY-v1-${encodeBase64Url(JSON.stringify(payload))}`;
}

export function decodeWeeklyResultCode(
  code: string
): WeeklyResultSharePayload | null {
  if (!code.startsWith('WEEKLY-v1-')) return null;
  try {
    const raw = decodeBase64Url(code.slice('WEEKLY-v1-'.length));
    const parsed = JSON.parse(raw) as WeeklyResultSharePayload;
    if (!parsed || typeof parsed.weekKey !== 'string' || typeof parsed.net !== 'number') {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function compareWeeklyResults(
  mine: WeeklyResultSharePayload,
  peer: WeeklyResultSharePayload
): {
  sameWeek: boolean;
  netDiff: number;
  timeDiffMs: number;
  winner: 'mine' | 'peer' | 'draw';
} {
  const netDiff = Math.round((mine.net - peer.net) * 100) / 100;
  const timeDiffMs = mine.totalTimeMs - peer.totalTimeMs;
  let winner: 'mine' | 'peer' | 'draw' = 'draw';
  if (netDiff > 0) winner = 'mine';
  else if (netDiff < 0) winner = 'peer';
  else if (timeDiffMs < 0) winner = 'mine';
  else if (timeDiffMs > 0) winner = 'peer';

  return {
    sameWeek: mine.weekKey === peer.weekKey && mine.grade === peer.grade,
    netDiff,
    timeDiffMs,
    winner,
  };
}

// ---------------------------------------------------------------------------
// 3. 1v1 Speed Duel (Deterministic Share Code + Calibrated Ghost Bot)
// ---------------------------------------------------------------------------

export interface DuelChallengePayload {
  seed: number;
  grade: Grade;
  subjectId?: SubjectId;
  questionCount: number;
  creatorName?: string;
}

export function generateDuelChallengeCode(
  payload: DuelChallengePayload
): string {
  return `DUEL-v1-${encodeBase64Url(JSON.stringify(payload))}`;
}

export function decodeDuelChallengeCode(
  shareCode: string
): DuelChallengePayload | null {
  if (!shareCode.startsWith('DUEL-v1-')) return null;
  try {
    const json = decodeBase64Url(shareCode.slice('DUEL-v1-'.length));
    const parsed = JSON.parse(json) as Partial<DuelChallengePayload>;
    if (
      typeof parsed.seed !== 'number' ||
      !parsed.grade ||
      ![9, 10, 11].includes(parsed.grade)
    ) {
      return null;
    }
    return {
      seed: parsed.seed,
      grade: parsed.grade as Grade,
      subjectId: parsed.subjectId,
      questionCount: parsed.questionCount ?? 10,
      creatorName: parsed.creatorName,
    };
  } catch {
    return null;
  }
}

export function selectDuelQuestions(
  pool: Question[],
  payload: DuelChallengePayload
): Question[] {
  const rng = createSeededRng(payload.seed);
  const filtered = pool.filter((q) => {
    if (q.grade !== payload.grade) return false;
    if (payload.subjectId && q.subjectId !== payload.subjectId) return false;
    return true;
  });
  return seededShuffle(filtered, rng).slice(0, payload.questionCount);
}

export interface GhostBotOptions {
  name?: string;
  targetAccuracy: number; // 0..1
  avgTimePerQuestionMs: number;
  seed: number;
}

export function simulateGhostBot(
  questions: Question[],
  options: GhostBotOptions
): LocalDuelParticipant {
  const rng = createSeededRng(options.seed ^ 0x9e3779b9);
  const accuracy = Math.min(1, Math.max(0, options.targetAccuracy));
  const answers: Record<string, OptionKey | null> = {};
  let totalTimeMs = 0;

  for (const q of questions) {
    const jitter = 0.7 + rng() * 0.6;
    totalTimeMs += Math.round(Math.max(3000, options.avgTimePerQuestionMs * jitter));

    const roll = rng();
    if (roll < accuracy) {
      answers[q.id] = q.correctKey;
    } else if (roll < accuracy + (1 - accuracy) * 0.2) {
      answers[q.id] = null; // realistic blank
    } else {
      const wrongKeys = ALL_OPTION_KEYS.filter((k) => k !== q.correctKey);
      answers[q.id] = wrongKeys[Math.floor(rng() * wrongKeys.length)];
    }
  }

  const summary = calculateExamScore(questions, answers, 'yks_net');
  return {
    name: options.name ?? 'Hayalet Rakip Botu',
    isBot: true,
    score: summary.correct,
    net: summary.net,
    totalTimeMs,
    answers,
  };
}

export async function createLocalDuelMatch(
  pool: Question[],
  options: {
    grade: Grade;
    subjectId?: SubjectId;
    questionCount?: number;
    seed?: number;
    shareCode?: string;
    playerName: string;
    ghostBot?: Omit<GhostBotOptions, 'seed'>;
    now?: Date;
  }
): Promise<{ match: LocalDuelMatch; questions: Question[] }> {
  const now = options.now ?? new Date();
  let payload: DuelChallengePayload;

  if (options.shareCode) {
    const decoded = decodeDuelChallengeCode(options.shareCode);
    if (!decoded) {
      throw new Error('Geçersiz düello davet kodu.');
    }
    payload = decoded;
  } else {
    payload = {
      seed: options.seed ?? Math.floor(now.getTime() % 2147483647),
      grade: options.grade,
      subjectId: options.subjectId,
      questionCount: options.questionCount ?? 10,
      creatorName: options.playerName,
    };
  }

  const shareCode = options.shareCode ?? generateDuelChallengeCode(payload);
  const questions = selectDuelQuestions(pool, payload);

  const opponent: LocalDuelParticipant = options.ghostBot
    ? simulateGhostBot(questions, { ...options.ghostBot, seed: payload.seed })
    : {
        name: payload.creatorName && options.shareCode ? payload.creatorName : 'Rakip',
        isBot: false,
        score: 0,
        net: 0,
        totalTimeMs: 0,
        answers: {},
      };

  const match: LocalDuelMatch = {
    id: `duel_${payload.seed}_${now.getTime()}`,
    shareCode,
    seed: payload.seed,
    grade: payload.grade,
    subjectId: payload.subjectId,
    questionIds: questions.map((q) => q.id),
    player: {
      name: options.playerName,
      isBot: false,
      score: 0,
      net: 0,
      totalTimeMs: 0,
      answers: {},
    },
    opponent,
    status: 'in_progress',
    createdAt: now.toISOString(),
  };

  await putItem('duelMatches', match);
  return { match, questions };
}

export async function completeLocalDuelMatch(
  matchId: string,
  playerAnswers: Record<string, OptionKey | null>,
  playerTotalTimeMs: number,
  questions: Question[],
  opponentOverride?: LocalDuelParticipant,
  now: Date = new Date()
): Promise<LocalDuelMatch | undefined> {
  const existing = await getItem('duelMatches', matchId);
  if (!existing) return undefined;

  const summary = calculateExamScore(questions, playerAnswers, 'yks_net');
  const player: LocalDuelParticipant = {
    ...existing.player,
    score: summary.correct,
    net: summary.net,
    totalTimeMs: playerTotalTimeMs,
    answers: { ...playerAnswers },
  };
  const opponent = opponentOverride ?? existing.opponent;

  let winner: LocalDuelMatch['winner'] = 'draw';
  if (player.net > opponent.net) {
    winner = 'player';
  } else if (player.net < opponent.net) {
    winner = 'opponent';
  } else if (player.totalTimeMs < opponent.totalTimeMs) {
    winner = 'player';
  } else if (player.totalTimeMs > opponent.totalTimeMs) {
    winner = 'opponent';
  }

  const completed: LocalDuelMatch = {
    ...existing,
    player,
    opponent,
    status: 'completed',
    winner,
    completedAt: now.toISOString(),
  };

  return putItem('duelMatches', completed);
}

// ---------------------------------------------------------------------------
// 4. Local Q&A Board (StackExchange Model + Shareable JSON Packs)
// ---------------------------------------------------------------------------

export interface CreateQAInput {
  grade: Grade;
  subjectId: SubjectId;
  topicId?: string;
  title: string;
  body: string;
  authorHandle: string;
  tags?: string[];
}

export async function createQAItem(
  input: CreateQAInput,
  now: Date = new Date()
): Promise<LocalQAItem> {
  const iso = now.toISOString();
  const item: LocalQAItem = {
    id: `qa_${now.getTime()}_${Math.floor(Math.random() * 10000)}`,
    grade: input.grade,
    subjectId: input.subjectId,
    topicId: input.topicId,
    title: input.title.trim(),
    body: input.body.trim(),
    authorHandle: input.authorHandle.trim() || 'ogrenci',
    tags: (input.tags ?? []).map((t) => t.trim().toLowerCase()).filter(Boolean),
    votes: 0,
    answers: [],
    solved: false,
    createdAt: iso,
    updatedAt: iso,
  };
  return putItem('qaItems', item);
}

export async function addQAAnswer(
  itemId: string,
  body: string,
  authorHandle: string,
  now: Date = new Date()
): Promise<LocalQAItem | undefined> {
  const existing = await getItem('qaItems', itemId);
  if (!existing) return undefined;
  const iso = now.toISOString();
  const answer: LocalQAAnswer = {
    id: `ans_${now.getTime()}_${Math.floor(Math.random() * 10000)}`,
    body: body.trim(),
    authorHandle: authorHandle.trim() || 'ogrenci',
    votes: 0,
    isAccepted: false,
    createdAt: iso,
  };
  return putItem('qaItems', {
    ...existing,
    answers: [...existing.answers, answer],
    updatedAt: iso,
  });
}

export async function acceptQAAnswer(
  itemId: string,
  answerId: string,
  now: Date = new Date()
): Promise<LocalQAItem | undefined> {
  const existing = await getItem('qaItems', itemId);
  if (!existing) return undefined;
  const hasTarget = existing.answers.some((a) => a.id === answerId);
  if (!hasTarget) return undefined;

  const updatedAnswers = existing.answers.map((a) => ({
    ...a,
    isAccepted: a.id === answerId,
  }));

  return putItem('qaItems', {
    ...existing,
    answers: updatedAnswers,
    solved: true,
    updatedAt: now.toISOString(),
  });
}

export async function voteQAItem(
  itemId: string,
  delta: 1 | -1
): Promise<LocalQAItem | undefined> {
  const existing = await getItem('qaItems', itemId);
  if (!existing) return undefined;
  return putItem('qaItems', {
    ...existing,
    votes: existing.votes + delta,
    updatedAt: new Date().toISOString(),
  });
}

export async function voteQAAnswer(
  itemId: string,
  answerId: string,
  delta: 1 | -1
): Promise<LocalQAItem | undefined> {
  const existing = await getItem('qaItems', itemId);
  if (!existing) return undefined;
  const updatedAnswers = existing.answers.map((a) =>
    a.id === answerId ? { ...a, votes: a.votes + delta } : a
  );
  return putItem('qaItems', {
    ...existing,
    answers: updatedAnswers,
    updatedAt: new Date().toISOString(),
  });
}

export function searchQAItems(
  items: LocalQAItem[],
  query: string,
  filters?: { grade?: Grade; subjectId?: SubjectId; tag?: string; solved?: boolean }
): LocalQAItem[] {
  const q = query.trim().toLowerCase();
  return items.filter((item) => {
    if (filters?.grade !== undefined && item.grade !== filters.grade) return false;
    if (filters?.subjectId !== undefined && item.subjectId !== filters.subjectId)
      return false;
    if (filters?.solved !== undefined && item.solved !== filters.solved)
      return false;
    if (filters?.tag && !item.tags.includes(filters.tag.toLowerCase()))
      return false;
    if (!q) return true;
    const haystack = [
      item.title,
      item.body,
      ...item.tags,
      ...item.answers.map((a) => a.body),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

export function exportQAPack(items: LocalQAItem[]): string {
  return JSON.stringify(
    {
      packType: 'online-dershane-qa-pack',
      schemaVersion: 1,
      exportedAt: new Date().toISOString(),
      items,
    },
    null,
    2
  );
}

export async function importQAPack(json: string): Promise<{
  imported: number;
  errors: string[];
}> {
  try {
    const parsed = JSON.parse(json) as {
      packType?: string;
      items?: LocalQAItem[];
    };
    if (
      parsed.packType !== 'online-dershane-qa-pack' ||
      !Array.isArray(parsed.items)
    ) {
      return { imported: 0, errors: ['Geçersiz Soru-Cevap paketi formatı.'] };
    }
    const validItems = parsed.items.filter(
      (i) => i && typeof i.id === 'string' && typeof i.title === 'string'
    );
    const imported = await putMany('qaItems', validItems);
    return { imported, errors: [] };
  } catch {
    return { imported: 0, errors: ['JSON ayrıştırılamadı.'] };
  }
}

export async function getAllQAItems(): Promise<LocalQAItem[]> {
  return getAllItems('qaItems');
}
