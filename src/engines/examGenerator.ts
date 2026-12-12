import type {
  DifficultyDistribution,
  DifficultyTier,
  ExamAttemptAnswer,
  ExamConfig,
  ExamScoreSummary,
  ExamSession,
  Grade,
  OptionKey,
  Question,
  ScoringMode,
  SubjectId,
  Track,
} from '../types';
import { putItem } from '../storage/indexedDb';

const ALL_DIFFICULTIES: readonly DifficultyTier[] = [
  'kazanim',
  'standart',
  'yeni_nesil',
  'derece',
] as const;

export const TRACK_SUBJECTS: Record<Track, readonly SubjectId[]> = {
  ortak: [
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
  ],
  sayisal: ['matematik', 'fizik', 'kimya', 'biyoloji'],
  esit_agirlik: ['matematik', 'edebiyat', 'tarih', 'cografya'],
  sozel: ['edebiyat', 'tarih', 'cografya', 'felsefe', 'din_kulturu'],
};

export interface GeneratedExamBreakdown {
  byGrade: Partial<Record<Grade, number>>;
  bySubject: Partial<Record<SubjectId, number>>;
  byDifficulty: Record<DifficultyTier, number>;
}

export interface GeneratedExam {
  config: ExamConfig;
  questions: Question[];
  breakdown: GeneratedExamBreakdown;
}

export interface SarmalExamOptions {
  grade: Grade;
  questionCount: number;
  track?: Track;
  subjectIds?: SubjectId[];
  upToUnitIds?: string[];
  difficulties?: DifficultyTier[];
  difficultyDistribution?: DifficultyDistribution;
  durationMinutes?: number;
  scoringMode?: ScoringMode;
  seed?: number;
  title?: string;
}

/**
 * Deterministic Mulberry32 PRNG for reproducible exam generation.
 */
export function createSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seededShuffle<T>(items: readonly T[], rng: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

function computeBreakdown(questions: Question[]): GeneratedExamBreakdown {
  const byGrade: Partial<Record<Grade, number>> = {};
  const bySubject: Partial<Record<SubjectId, number>> = {};
  const byDifficulty: Record<DifficultyTier, number> = {
    kazanim: 0,
    standart: 0,
    yeni_nesil: 0,
    derece: 0,
  };

  for (const q of questions) {
    byGrade[q.grade] = (byGrade[q.grade] ?? 0) + 1;
    bySubject[q.subjectId] = (bySubject[q.subjectId] ?? 0) + 1;
    byDifficulty[q.difficulty] += 1;
  }

  return { byGrade, bySubject, byDifficulty };
}

export function filterQuestionsByConfig(
  pool: Question[],
  config: Partial<ExamConfig>
): Question[] {
  return pool.filter((q) => {
    if (config.grade !== undefined && config.mode !== 'sarmal' && q.grade !== config.grade) {
      return false;
    }
    if (config.subjectIds && config.subjectIds.length > 0) {
      if (!config.subjectIds.includes(q.subjectId)) return false;
    }
    if (config.unitIds && config.unitIds.length > 0) {
      if (!config.unitIds.includes(q.unitId)) return false;
    }
    if (config.topicIds && config.topicIds.length > 0) {
      if (!config.topicIds.includes(q.topicId)) return false;
    }
    if (config.difficulties && config.difficulties.length > 0) {
      if (!config.difficulties.includes(q.difficulty)) return false;
    }
    return true;
  });
}

function selectWithDifficultyDistribution(
  candidates: Question[],
  count: number,
  distribution: DifficultyDistribution | undefined,
  rng: () => number
): Question[] {
  if (count <= 0 || candidates.length === 0) return [];
  const shuffled = seededShuffle(candidates, rng);

  if (!distribution) {
    return shuffled.slice(0, count);
  }

  const entries = ALL_DIFFICULTIES.map((tier) => ({
    tier,
    weight: Math.max(0, distribution[tier] ?? 0),
  })).filter((e) => e.weight > 0);

  const totalWeight = entries.reduce((sum, e) => sum + e.weight, 0);
  if (totalWeight <= 0) {
    return shuffled.slice(0, count);
  }

  const byTier = new Map<DifficultyTier, Question[]>();
  for (const tier of ALL_DIFFICULTIES) {
    byTier.set(
      tier,
      shuffled.filter((q) => q.difficulty === tier)
    );
  }

  const picked: Question[] = [];
  const pickedIds = new Set<string>();
  let allocated = 0;

  const quotas = entries.map((entry, idx) => {
    const exact = (entry.weight / totalWeight) * count;
    const quota =
      idx === entries.length - 1
        ? Math.max(0, count - allocated)
        : Math.floor(exact);
    allocated += quota;
    return { tier: entry.tier, quota };
  });

  for (const { tier, quota } of quotas) {
    const bucket = byTier.get(tier) ?? [];
    for (let i = 0; i < Math.min(quota, bucket.length); i += 1) {
      const q = bucket[i];
      if (!pickedIds.has(q.id)) {
        picked.push(q);
        pickedIds.add(q.id);
      }
    }
  }

  if (picked.length < count) {
    for (const q of shuffled) {
      if (picked.length >= count) break;
      if (!pickedIds.has(q.id)) {
        picked.push(q);
        pickedIds.add(q.id);
      }
    }
  }

  return seededShuffle(picked, rng);
}

export function generateCustomExam(
  pool: Question[],
  config: ExamConfig
): GeneratedExam {
  const seed = config.seed ?? Date.now();
  const rng = createSeededRng(seed);
  const filtered = filterQuestionsByConfig(pool, config);
  const questions = selectWithDifficultyDistribution(
    filtered,
    config.questionCount,
    config.difficultyDistribution,
    rng
  );

  return {
    config: { ...config, seed },
    questions,
    breakdown: computeBreakdown(questions),
  };
}

/**
 * Sarmal Deneme Generator:
 * - Grade 10: 70% Grade 10 + 30% Grade 9 review
 * - Grade 11: 60% Grade 11 (AYT track-aware) + 40% TYT (Grade 9–10 mix)
 * - Grade 9: Cumulative unit-progressive exam across Grade 9 units
 */
export function generateSarmalExam(
  pool: Question[],
  options: SarmalExamOptions
): GeneratedExam {
  const seed = options.seed ?? Date.now();
  const rng = createSeededRng(seed);
  const track: Track = options.track ?? 'ortak';
  const count = Math.max(1, options.questionCount);

  const filterDifficultyAndSubjects = (
    items: Question[],
    subjectFilter?: readonly SubjectId[]
  ): Question[] =>
    items.filter((q) => {
      if (subjectFilter && subjectFilter.length > 0 && !subjectFilter.includes(q.subjectId)) {
        return false;
      }
      if (options.difficulties && options.difficulties.length > 0) {
        if (!options.difficulties.includes(q.difficulty)) return false;
      }
      return true;
    });

  let selected: Question[] = [];

  if (options.grade === 10) {
    const g10Target = Math.round(count * 0.7);
    const g9Target = count - g10Target;

    const g10Pool = filterDifficultyAndSubjects(
      pool.filter((q) => q.grade === 10),
      options.subjectIds
    );
    const g9Pool = filterDifficultyAndSubjects(
      pool.filter((q) => q.grade === 9),
      options.subjectIds
    );

    const g10Picked = selectWithDifficultyDistribution(
      g10Pool,
      g10Target,
      options.difficultyDistribution,
      rng
    );
    const g9Picked = selectWithDifficultyDistribution(
      g9Pool,
      g9Target,
      options.difficultyDistribution,
      rng
    );

    selected = [...g10Picked, ...g9Picked];
    if (selected.length < count) {
      const pickedIds = new Set(selected.map((q) => q.id));
      const leftovers = seededShuffle(
        [...g10Pool, ...g9Pool].filter((q) => !pickedIds.has(q.id)),
        rng
      );
      selected.push(...leftovers.slice(0, count - selected.length));
    }
  } else if (options.grade === 11) {
    const g11Target = Math.round(count * 0.6);
    const tytTarget = count - g11Target;

    const trackSubjects =
      options.subjectIds && options.subjectIds.length > 0
        ? options.subjectIds
        : TRACK_SUBJECTS[track];

    const g11Pool = filterDifficultyAndSubjects(
      pool.filter((q) => q.grade === 11),
      trackSubjects
    );
    const tytPool = filterDifficultyAndSubjects(
      pool.filter((q) => q.grade === 9 || q.grade === 10),
      options.subjectIds
    );

    const g11Picked = selectWithDifficultyDistribution(
      g11Pool,
      g11Target,
      options.difficultyDistribution,
      rng
    );
    const tytPicked = selectWithDifficultyDistribution(
      tytPool,
      tytTarget,
      options.difficultyDistribution,
      rng
    );

    selected = [...g11Picked, ...tytPicked];
    if (selected.length < count) {
      const pickedIds = new Set(selected.map((q) => q.id));
      const leftovers = seededShuffle(
        [...g11Pool, ...tytPool].filter((q) => !pickedIds.has(q.id)),
        rng
      );
      selected.push(...leftovers.slice(0, count - selected.length));
    }
  } else {
    // Grade 9 cumulative unit-progressive sarmal
    let g9Pool = filterDifficultyAndSubjects(
      pool.filter((q) => q.grade === 9),
      options.subjectIds
    );
    if (options.upToUnitIds && options.upToUnitIds.length > 0) {
      const allowedUnits = new Set(options.upToUnitIds);
      const scoped = g9Pool.filter((q) => allowedUnits.has(q.unitId));
      if (scoped.length > 0) {
        g9Pool = scoped;
      }
    }

    // Group by unitId so every cumulative unit is represented progressively
    const unitOrder = Array.from(new Set(g9Pool.map((q) => q.unitId))).sort();
    const pickedIds = new Set<string>();
    const unitBuckets = unitOrder.map((unitId) =>
      seededShuffle(
        g9Pool.filter((q) => q.unitId === unitId),
        rng
      )
    );

    // Round-robin pass favoring later units slightly while guaranteeing coverage
    if (options.difficultyDistribution) {
      selected = selectWithDifficultyDistribution(
        g9Pool,
        count,
        options.difficultyDistribution,
        rng
      );
    } else {
      let progress = true;
      while (selected.length < count && progress) {
        progress = false;
        for (let idx = unitBuckets.length - 1; idx >= 0; idx -= 1) {
          if (selected.length >= count) break;
          const next = unitBuckets[idx].shift();
          if (next && !pickedIds.has(next.id)) {
            selected.push(next);
            pickedIds.add(next.id);
            progress = true;
          }
        }
      }
    }
  }

  const finalQuestions = seededShuffle(selected, rng);
  const config: ExamConfig = {
    title:
      options.title ??
      `${options.grade}. Sınıf Sarmal Deneme (${finalQuestions.length} Soru)`,
    mode: 'sarmal',
    scoringMode: options.scoringMode ?? 'yks_net',
    grade: options.grade,
    track,
    subjectIds: options.subjectIds,
    unitIds: options.upToUnitIds,
    difficulties: options.difficulties,
    difficultyDistribution: options.difficultyDistribution,
    questionCount: finalQuestions.length,
    durationMinutes:
      options.durationMinutes ?? Math.max(10, Math.round(finalQuestions.length * 1.5)),
    seed,
  };

  return {
    config,
    questions: finalQuestions,
    breakdown: computeBreakdown(finalQuestions),
  };
}

export function generateExam(
  pool: Question[],
  config: ExamConfig
): GeneratedExam {
  if (config.mode === 'sarmal') {
    return generateSarmalExam(pool, {
      grade: config.grade,
      questionCount: config.questionCount,
      track: config.track,
      subjectIds: config.subjectIds,
      upToUnitIds: config.unitIds,
      difficulties: config.difficulties,
      difficultyDistribution: config.difficultyDistribution,
      durationMinutes: config.durationMinutes,
      scoringMode: config.scoringMode,
      seed: config.seed,
      title: config.title,
    });
  }
  return generateCustomExam(pool, config);
}

export function calculateExamScore(
  questions: Question[],
  answers: Record<string, ExamAttemptAnswer | OptionKey | null | undefined>,
  scoringMode: ScoringMode = 'yks_net'
): ExamScoreSummary {
  let correct = 0;
  let wrong = 0;
  let blank = 0;

  for (const question of questions) {
    const raw = answers[question.id];
    const selectedKey: OptionKey | null =
      raw === undefined || raw === null
        ? null
        : typeof raw === 'string'
        ? raw
        : raw.selectedKey;

    if (selectedKey === null) {
      blank += 1;
    } else if (selectedKey === question.correctKey) {
      correct += 1;
    } else {
      wrong += 1;
    }
  }

  const totalQuestions = questions.length;
  const net =
    scoringMode === 'yks_net' ? round2(correct - wrong / 4) : correct;
  const rawScore =
    totalQuestions > 0 ? round2((correct / totalQuestions) * 100) : 0;
  const attempted = correct + wrong;
  const accuracyPercent =
    attempted > 0 ? round2((correct / attempted) * 100) : 0;

  return {
    totalQuestions,
    correct,
    wrong,
    blank,
    net,
    rawScore,
    accuracyPercent,
  };
}

export function createExamSession(
  generated: GeneratedExam,
  id?: string,
  now: Date = new Date()
): ExamSession {
  const sessionId =
    id ?? `exam_${now.getTime()}_${Math.floor(Math.random() * 10000)}`;
  return {
    id: sessionId,
    config: { ...generated.config, id: sessionId },
    questionIds: generated.questions.map((q) => q.id),
    answers: {},
    startedAt: now.toISOString(),
    status: 'in_progress',
  };
}

export async function gradeAndCompleteExamSession(
  session: ExamSession,
  questions: Question[],
  persist = true,
  now: Date = new Date()
): Promise<ExamSession> {
  const summary = calculateExamScore(
    questions,
    session.answers,
    session.config.scoringMode
  );
  const completed: ExamSession = {
    ...session,
    status: 'completed',
    completedAt: now.toISOString(),
    summary,
  };
  if (persist) {
    await putItem('examSessions', completed);
  }
  return completed;
}
