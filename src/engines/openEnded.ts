import type {
  ByokAiConfig,
  OpenEndedAiFeedback,
  OpenEndedQuestion,
  OpenEndedRubricScore,
  OpenEndedSubmission,
} from '../types';
import { getAllItems, putItem } from '../storage/indexedDb';
import { callByokCompletion } from './byokAi';

export interface RubricCalculationResult {
  rubricScores: OpenEndedRubricScore[];
  totalScore: number;
  maxPoints: number;
  percentage: number;
}

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

export function calculateRubricSelfGrade(
  question: OpenEndedQuestion,
  awardedPointsByStep: number[],
  commentsByStep: string[] = []
): RubricCalculationResult {
  const rubricScores: OpenEndedRubricScore[] = question.rubric.map(
    (item, idx) => {
      const rawAwarded = awardedPointsByStep[idx] ?? 0;
      const awardedPoints = round2(clamp(rawAwarded, 0, item.points));
      return {
        stepIndex: idx,
        step: item.step,
        maxPoints: item.points,
        awardedPoints,
        comment: commentsByStep[idx],
      };
    }
  );

  const rubricMax = question.rubric.reduce((sum, r) => sum + r.points, 0);
  const maxPoints = rubricMax > 0 ? rubricMax : question.maxPoints;
  const totalScore = round2(
    Math.min(
      maxPoints,
      rubricScores.reduce((sum, s) => sum + s.awardedPoints, 0)
    )
  );
  const percentage = maxPoints > 0 ? round2((totalScore / maxPoints) * 100) : 0;

  return {
    rubricScores,
    totalScore,
    maxPoints,
    percentage,
  };
}

export function buildOpenEndedGradingPrompt(
  question: OpenEndedQuestion,
  studentAnswer: string
): string {
  const rubricLines = question.rubric
    .map((r, i) => `${i + 1}. ${r.step} (${r.points} puan)`)
    .join('\n');

  return [
    `Sen bir Türk lisesi (${question.grade}. sınıf) öğretmenisin. Aşağıdaki açık uçlu yazılı sorusunu verilen puanlama anahtarına (rubrik) göre objektif biçimde değerlendir.`,
    '',
    `Kazanım Kodu: ${question.kazanimCode}`,
    `Toplam Puan: ${question.maxPoints}`,
    '',
    'SORU:',
    question.prompt,
    '',
    'PUANLAMA ANAHTARI (RUBRİK):',
    rubricLines,
    '',
    'ÖRNEK ÇÖZÜM / MODEL CEVAP:',
    question.modelAnswer,
    '',
    'ÖĞRENCİ CEVABI:',
    studentAnswer.trim() || '(Boş bırakıldı)',
    '',
    'Lütfen yanıtını yalnızca geçerli bir JSON nesnesi olarak döndür:',
    '{"summary":"Kısa değerlendirme","strengths":["Doğru yapılan adımlar"],"improvements":["Eksik veya geliştirilmesi gereken noktalar"],"suggestedTotal":0}',
  ].join('\n');
}

function parseAiFeedbackJson(
  rawText: string,
  provider: string,
  model: string | undefined,
  rawPrompt: string,
  maxPoints: number,
  now: Date
): OpenEndedAiFeedback {
  const trimmed = rawText.trim();
  const jsonMatch = trimmed.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    try {
      const parsed = JSON.parse(jsonMatch[0]) as Record<string, unknown>;
      const summary =
        typeof parsed.summary === 'string' && parsed.summary.trim().length > 0
          ? parsed.summary.trim()
          : trimmed.slice(0, 500);
      const strengths = Array.isArray(parsed.strengths)
        ? parsed.strengths.filter((x): x is string => typeof x === 'string')
        : [];
      const improvements = Array.isArray(parsed.improvements)
        ? parsed.improvements.filter((x): x is string => typeof x === 'string')
        : [];
      const suggestedTotal =
        typeof parsed.suggestedTotal === 'number' &&
        Number.isFinite(parsed.suggestedTotal)
          ? round2(clamp(parsed.suggestedTotal, 0, maxPoints))
          : undefined;

      return {
        provider,
        model,
        summary,
        strengths,
        improvements,
        suggestedTotal,
        rawPrompt,
        evaluatedAt: now.toISOString(),
      };
    } catch {
      // fall through to plain text summary
    }
  }

  return {
    provider,
    model,
    summary: trimmed || 'Değerlendirme yanıtı alınamadı.',
    strengths: [],
    improvements: [],
    rawPrompt,
    evaluatedAt: now.toISOString(),
  };
}

/**
 * Client-side BYOK AI grading adapter.
 * Connects directly from the user's browser to OpenRouter (:free), OpenAI-compatible, Gemini REST, or local Ollama endpoints.
 * When provider === 'none', returns a copyable prompt without making any network call.
 */
export async function evaluateOpenEndedWithByok(
  question: OpenEndedQuestion,
  studentAnswer: string,
  config: ByokAiConfig,
  fetchImpl: typeof fetch | undefined = typeof fetch === 'function'
    ? fetch
    : undefined,
  now: Date = new Date(),
  overrideModel?: string
): Promise<OpenEndedAiFeedback> {
  const prompt = buildOpenEndedGradingPrompt(question, studentAnswer);

  if (config.provider === 'none') {
    return {
      provider: 'none',
      summary:
        'API anahtarı yapılandırılmadı. Ayarlar sayfasından ücretsiz OpenRouter (:free) bağlayabilir veya hazırlanan değerlendirme istemini (prompt) kopyalayıp kullanabilirsin.',
      strengths: [],
      improvements: [],
      rawPrompt: prompt,
      evaluatedAt: now.toISOString(),
    };
  }

  const res = await callByokCompletion(
    config,
    'Yalnızca geçerli JSON döndüren bir öğretmen değerlendiricisisin.',
    prompt,
    fetchImpl,
    overrideModel,
  );

  return parseAiFeedbackJson(
    res.text,
    res.provider,
    res.model,
    prompt,
    question.maxPoints,
    now
  );
}

export function createOpenEndedSubmission(
  question: OpenEndedQuestion,
  studentAnswer: string,
  awardedPointsByStep: number[],
  options?: {
    commentsByStep?: string[];
    aiFeedback?: OpenEndedAiFeedback;
    id?: string;
    now?: Date;
  }
): OpenEndedSubmission {
  const now = options?.now ?? new Date();
  const calc = calculateRubricSelfGrade(
    question,
    awardedPointsByStep,
    options?.commentsByStep
  );
  return {
    id:
      options?.id ??
      `oe_${question.id}_${now.getTime()}_${Math.floor(Math.random() * 1000)}`,
    questionId: question.id,
    grade: question.grade,
    subjectId: question.subjectId,
    topicId: question.topicId,
    kazanimCode: question.kazanimCode,
    studentAnswer,
    rubricScores: calc.rubricScores,
    totalScore: calc.totalScore,
    maxPoints: calc.maxPoints,
    aiFeedback: options?.aiFeedback,
    submittedAt: now.toISOString(),
  };
}

export async function saveOpenEndedSubmission(
  submission: OpenEndedSubmission
): Promise<OpenEndedSubmission> {
  return putItem('openEndedSubmissions', submission);
}

export async function getAllOpenEndedSubmissions(): Promise<
  OpenEndedSubmission[]
> {
  return getAllItems('openEndedSubmissions');
}
