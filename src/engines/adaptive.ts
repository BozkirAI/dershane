import type {
  AdaptiveRating,
  DifficultyTier,
  ExamAttemptAnswer,
  Grade,
  OptionKey,
  Question,
  SubjectId,
} from '../types';
import { getAllItems, getItem, putItem, putMany } from '../storage/indexedDb';

export const DIFFICULTY_ANCHOR_RATINGS: Record<DifficultyTier, number> = {
  kazanim: 900,
  standart: 1150,
  yeni_nesil: 1400,
  derece: 1650,
};

export const INITIAL_ADAPTIVE_RATING = 1100;
export const INITIAL_RATING_DEVIATION = 250;
export const MIN_RATING_DEVIATION = 50;

export function makeAdaptiveRatingId(
  grade: Grade,
  subjectId: SubjectId,
  topicId?: string
): string {
  return topicId
    ? `elo_${grade}_${subjectId}_${topicId}`
    : `elo_${grade}_${subjectId}`;
}

export function expectedSuccessProbability(
  studentRating: number,
  questionRating: number
): number {
  return 1 / (1 + Math.pow(10, (questionRating - studentRating) / 400));
}

export function ratingToRecommendedTier(rating: number): DifficultyTier {
  if (rating < 1025) return 'kazanim';
  if (rating < 1275) return 'standart';
  if (rating < 1525) return 'yeni_nesil';
  return 'derece';
}

export function createInitialAdaptiveRating(
  grade: Grade,
  subjectId: SubjectId,
  topicId?: string,
  now: Date = new Date()
): AdaptiveRating {
  return {
    id: makeAdaptiveRatingId(grade, subjectId, topicId),
    grade,
    subjectId,
    topicId,
    rating: INITIAL_ADAPTIVE_RATING,
    rd: INITIAL_RATING_DEVIATION,
    samples: 0,
    recommendedTier: ratingToRecommendedTier(INITIAL_ADAPTIVE_RATING),
    updatedAt: now.toISOString(),
  };
}

export interface AdaptiveUpdateOptions {
  isBlank?: boolean;
  timeMs?: number;
  now?: Date;
}

/**
 * Elo / IRT-inspired proficiency update.
 * Higher rating deviation (rd) yields faster initial convergence;
 * blank answers apply a softer negative signal (0.25) than wrong answers (0).
 */
export function updateAdaptiveRating(
  current: AdaptiveRating,
  difficulty: DifficultyTier,
  isCorrect: boolean,
  options?: AdaptiveUpdateOptions
): AdaptiveRating {
  const now = options?.now ?? new Date();
  const questionRating = DIFFICULTY_ANCHOR_RATINGS[difficulty];
  const expected = expectedSuccessProbability(current.rating, questionRating);
  const actual = isCorrect ? 1 : options?.isBlank ? 0.25 : 0;

  // Dynamic K-factor scaled by uncertainty (rd)
  const uncertaintyRatio = current.rd / INITIAL_RATING_DEVIATION;
  const kFactor = 20 + 44 * Math.min(1.2, Math.max(0.2, uncertaintyRatio));

  let delta = kFactor * (actual - expected);

  // Small confidence modifier for very fast correct or very slow incorrect answers
  if (options?.timeMs !== undefined && options.timeMs > 0) {
    if (isCorrect && options.timeMs < 45_000) {
      delta *= 1.08;
    } else if (!isCorrect && options.timeMs > 180_000) {
      delta *= 1.05;
    }
  }

  const nextRating = Math.round(
    Math.min(2200, Math.max(500, current.rating + delta))
  );
  const nextRd = Math.round(
    Math.max(MIN_RATING_DEVIATION, current.rd * 0.93)
  );

  return {
    ...current,
    rating: nextRating,
    rd: nextRd,
    samples: current.samples + 1,
    recommendedTier: ratingToRecommendedTier(nextRating),
    updatedAt: now.toISOString(),
  };
}

export async function recordAdaptiveOutcome(
  question: Question,
  isCorrect: boolean,
  options?: AdaptiveUpdateOptions
): Promise<{ subjectRating: AdaptiveRating; topicRating: AdaptiveRating }> {
  const subjectIdKey = makeAdaptiveRatingId(question.grade, question.subjectId);
  const topicIdKey = makeAdaptiveRatingId(
    question.grade,
    question.subjectId,
    question.topicId
  );

  const existingSubject =
    (await getItem('adaptiveRatings', subjectIdKey)) ??
    createInitialAdaptiveRating(question.grade, question.subjectId, undefined, options?.now);
  const existingTopic =
    (await getItem('adaptiveRatings', topicIdKey)) ??
    createInitialAdaptiveRating(
      question.grade,
      question.subjectId,
      question.topicId,
      options?.now
    );

  const nextSubject = updateAdaptiveRating(
    existingSubject,
    question.difficulty,
    isCorrect,
    options
  );
  const nextTopic = updateAdaptiveRating(
    existingTopic,
    question.difficulty,
    isCorrect,
    options
  );

  await putMany('adaptiveRatings', [nextSubject, nextTopic]);
  return { subjectRating: nextSubject, topicRating: nextTopic };
}

export async function getAdaptiveRating(
  grade: Grade,
  subjectId: SubjectId,
  topicId?: string
): Promise<AdaptiveRating> {
  const id = makeAdaptiveRatingId(grade, subjectId, topicId);
  const existing = await getItem('adaptiveRatings', id);
  return existing ?? createInitialAdaptiveRating(grade, subjectId, topicId);
}

export async function getAllAdaptiveRatings(): Promise<AdaptiveRating[]> {
  return getAllItems('adaptiveRatings');
}

export interface DiagnosticPlacementResult {
  overallRating: number;
  recommendedTier: DifficultyTier;
  subjectRatings: AdaptiveRating[];
  topicRatings: AdaptiveRating[];
  priorityTopicIds: string[];
}

export function evaluateDiagnosticPlacement(
  questions: Question[],
  answers: Record<string, ExamAttemptAnswer | OptionKey | null | undefined>,
  now: Date = new Date()
): DiagnosticPlacementResult {
  const subjectMap = new Map<string, AdaptiveRating>();
  const topicMap = new Map<string, AdaptiveRating>();

  for (const q of questions) {
    const raw = answers[q.id];
    const selectedKey: OptionKey | null =
      raw === undefined || raw === null
        ? null
        : typeof raw === 'string'
        ? raw
        : raw.selectedKey;
    const timeMs =
      raw && typeof raw === 'object' ? raw.timeMs : undefined;
    const isBlank = selectedKey === null;
    const isCorrect = !isBlank && selectedKey === q.correctKey;

    const sKey = makeAdaptiveRatingId(q.grade, q.subjectId);
    const tKey = makeAdaptiveRatingId(q.grade, q.subjectId, q.topicId);

    const curS =
      subjectMap.get(sKey) ??
      createInitialAdaptiveRating(q.grade, q.subjectId, undefined, now);
    const curT =
      topicMap.get(tKey) ??
      createInitialAdaptiveRating(q.grade, q.subjectId, q.topicId, now);

    subjectMap.set(
      sKey,
      updateAdaptiveRating(curS, q.difficulty, isCorrect, { isBlank, timeMs, now })
    );
    topicMap.set(
      tKey,
      updateAdaptiveRating(curT, q.difficulty, isCorrect, { isBlank, timeMs, now })
    );
  }

  const subjectRatings = Array.from(subjectMap.values());
  const topicRatings = Array.from(topicMap.values());
  const overallRating =
    subjectRatings.length > 0
      ? Math.round(
          subjectRatings.reduce((acc, r) => acc + r.rating, 0) /
            subjectRatings.length
        )
      : INITIAL_ADAPTIVE_RATING;

  const priorityTopicIds = [...topicRatings]
    .sort((a, b) => a.rating - b.rating)
    .slice(0, 5)
    .map((r) => r.topicId ?? r.subjectId);

  return {
    overallRating,
    recommendedTier: ratingToRecommendedTier(overallRating),
    subjectRatings,
    topicRatings,
    priorityTopicIds,
  };
}

export async function saveDiagnosticPlacement(
  result: DiagnosticPlacementResult
): Promise<number> {
  return putMany('adaptiveRatings', [
    ...result.subjectRatings,
    ...result.topicRatings,
  ]);
}
