import type { FSRSCardState, FSRSRating } from '../types';

export interface FSRSParameters {
  requestRetention: number;
  maximumInterval: number;
  weights: readonly number[];
}

/**
 * Standard FSRS-5 default 19 parameters.
 */
export const DEFAULT_FSRS_WEIGHTS: readonly number[] = [
  0.40255, 1.18385, 3.173, 15.69105,
  7.1949, 0.5345, 1.4604, 0.0046,
  1.54575, 0.1192, 1.01925,
  1.9395, 0.11, 0.29605, 2.2698,
  0.2315, 2.9898,
  0.51655, 0.6621,
] as const;

export const DEFAULT_FSRS_PARAMETERS: FSRSParameters = {
  requestRetention: 0.9,
  maximumInterval: 36500,
  weights: DEFAULT_FSRS_WEIGHTS,
};

const FSRS_DECAY = -0.5;
const FSRS_FACTOR = 19 / 81;
const MS_PER_DAY = 24 * 60 * 60 * 1000;
const MS_PER_MINUTE = 60 * 1000;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function round4(value: number): number {
  return Math.round(value * 10000) / 10000;
}

export function createEmptyCard(
  id: string,
  now: Date = new Date()
): FSRSCardState {
  return {
    id,
    due: now.toISOString(),
    stability: 0,
    difficulty: 0,
    elapsedDays: 0,
    scheduledDays: 0,
    reps: 0,
    lapses: 0,
    state: 'new',
  };
}

/**
 * Power-law forgetting curve: R(t, S) = (1 + FACTOR * t / S) ^ DECAY
 */
export function computeRetrievability(
  elapsedDays: number,
  stability: number
): number {
  if (stability <= 0) return 0;
  const t = Math.max(0, elapsedDays);
  const r = Math.pow(1 + (FSRS_FACTOR * t) / stability, FSRS_DECAY);
  return clamp(r, 0, 1);
}

/**
 * Interval in days required for retrievability to reach requestRetention.
 */
export function nextInterval(
  stability: number,
  requestRetention: number = DEFAULT_FSRS_PARAMETERS.requestRetention,
  maximumInterval: number = DEFAULT_FSRS_PARAMETERS.maximumInterval
): number {
  const safeRetention = clamp(requestRetention, 0.5, 0.99);
  const raw =
    (stability / FSRS_FACTOR) *
    (Math.pow(safeRetention, 1 / FSRS_DECAY) - 1);
  return clamp(Math.round(raw), 1, maximumInterval);
}

export function initStability(
  rating: FSRSRating,
  weights: readonly number[] = DEFAULT_FSRS_WEIGHTS
): number {
  return Math.max(weights[rating - 1], 0.1);
}

export function initDifficulty(
  rating: FSRSRating,
  weights: readonly number[] = DEFAULT_FSRS_WEIGHTS
): number {
  const raw = weights[4] - Math.exp(weights[5] * (rating - 1)) + 1;
  return clamp(raw, 1, 10);
}

export function nextDifficulty(
  difficulty: number,
  rating: FSRSRating,
  weights: readonly number[] = DEFAULT_FSRS_WEIGHTS
): number {
  const d0 = initDifficulty(4, weights);
  const delta = -weights[6] * (rating - 3);
  // Linear damping toward bounds
  const damped = difficulty + delta * ((10 - difficulty) / 9);
  const meanReverted = weights[7] * d0 + (1 - weights[7]) * damped;
  return clamp(meanReverted, 1, 10);
}

export function nextRecallStability(
  difficulty: number,
  stability: number,
  retrievability: number,
  rating: FSRSRating,
  weights: readonly number[] = DEFAULT_FSRS_WEIGHTS
): number {
  const hardPenalty = rating === 2 ? weights[15] : 1;
  const easyBonus = rating === 4 ? weights[16] : 1;
  const factor =
    Math.exp(weights[8]) *
      (11 - difficulty) *
      Math.pow(Math.max(stability, 0.1), -weights[9]) *
      (Math.exp(weights[10] * (1 - retrievability)) - 1) *
      hardPenalty *
      easyBonus +
    1;
  return Math.max(0.1, stability * factor);
}

export function nextForgetStability(
  difficulty: number,
  stability: number,
  retrievability: number,
  weights: readonly number[] = DEFAULT_FSRS_WEIGHTS
): number {
  const s =
    weights[11] *
    Math.pow(difficulty, -weights[12]) *
    (Math.pow(Math.max(stability, 0.1) + 1, weights[13]) - 1) *
    Math.exp(weights[14] * (1 - retrievability));
  return Math.max(0.1, Math.min(s, stability));
}

export function shortTermStability(
  stability: number,
  rating: FSRSRating,
  weights: readonly number[] = DEFAULT_FSRS_WEIGHTS
): number {
  return Math.max(
    0.1,
    stability * Math.exp(weights[17] * (rating - 3 + weights[18]))
  );
}

export function getElapsedDays(
  card: FSRSCardState,
  now: Date = new Date()
): number {
  if (!card.lastReview || card.state === 'new') {
    return 0;
  }
  const last = Date.parse(card.lastReview);
  if (!Number.isFinite(last)) return 0;
  return Math.max(0, (now.getTime() - last) / MS_PER_DAY);
}

export function getCardRetrievability(
  card: FSRSCardState,
  now: Date = new Date()
): number {
  if (card.state === 'new' || card.stability <= 0) {
    return 0;
  }
  return computeRetrievability(getElapsedDays(card, now), card.stability);
}

export function isCardDue(
  card: FSRSCardState,
  now: Date = new Date()
): boolean {
  const dueTs = Date.parse(card.due);
  if (!Number.isFinite(dueTs)) return true;
  return dueTs <= now.getTime();
}

export function scheduleCard(
  card: FSRSCardState,
  rating: FSRSRating,
  now: Date = new Date(),
  paramsOverride?: Partial<FSRSParameters>
): FSRSCardState {
  const params: FSRSParameters = {
    ...DEFAULT_FSRS_PARAMETERS,
    ...(paramsOverride ?? {}),
  };
  const w = params.weights;
  const elapsedDays = getElapsedDays(card, now);

  let newStability: number;
  let newDifficulty: number;
  let newState = card.state;
  let newLapses = card.lapses;
  let scheduledDays = 0;
  let nextDueMs = now.getTime();

  if (card.state === 'new') {
    newStability = initStability(rating, w);
    newDifficulty = initDifficulty(rating, w);

    if (rating === 1) {
      newState = 'learning';
      scheduledDays = 0;
      nextDueMs = now.getTime() + 10 * MS_PER_MINUTE;
    } else if (rating === 2) {
      newState = 'learning';
      scheduledDays = 0;
      nextDueMs = now.getTime() + 12 * 60 * MS_PER_MINUTE;
    } else if (rating === 3) {
      newState = 'review';
      scheduledDays = nextInterval(
        newStability,
        params.requestRetention,
        params.maximumInterval
      );
      nextDueMs = now.getTime() + scheduledDays * MS_PER_DAY;
    } else {
      newState = 'review';
      const goodDays = nextInterval(
        initStability(3, w),
        params.requestRetention,
        params.maximumInterval
      );
      scheduledDays = Math.max(
        goodDays + 1,
        nextInterval(
          newStability,
          params.requestRetention,
          params.maximumInterval
        )
      );
      nextDueMs = now.getTime() + scheduledDays * MS_PER_DAY;
    }
  } else if (card.state === 'learning' || card.state === 'relearning') {
    const baseS = Math.max(card.stability, initStability(rating, w));
    const baseD = card.difficulty > 0 ? card.difficulty : initDifficulty(rating, w);
    newDifficulty = nextDifficulty(baseD, rating, w);
    newStability = shortTermStability(baseS, rating, w);

    if (rating === 1) {
      newState = card.state;
      scheduledDays = 0;
      nextDueMs = now.getTime() + 10 * MS_PER_MINUTE;
    } else if (rating === 2) {
      newState = card.state;
      scheduledDays = 1;
      nextDueMs = now.getTime() + 1 * MS_PER_DAY;
    } else if (rating === 3) {
      newState = 'review';
      scheduledDays = nextInterval(
        newStability,
        params.requestRetention,
        params.maximumInterval
      );
      nextDueMs = now.getTime() + scheduledDays * MS_PER_DAY;
    } else {
      newState = 'review';
      const goodDays = nextInterval(
        shortTermStability(baseS, 3, w),
        params.requestRetention,
        params.maximumInterval
      );
      scheduledDays = Math.max(
        goodDays + 1,
        nextInterval(
          newStability,
          params.requestRetention,
          params.maximumInterval
        )
      );
      nextDueMs = now.getTime() + scheduledDays * MS_PER_DAY;
    }
  } else {
    // 'review' state
    const r = computeRetrievability(elapsedDays, card.stability);
    newDifficulty = nextDifficulty(card.difficulty, rating, w);

    if (rating === 1) {
      newLapses += 1;
      newStability = nextForgetStability(card.difficulty, card.stability, r, w);
      newState = 'relearning';
      scheduledDays = 0;
      nextDueMs = now.getTime() + 10 * MS_PER_MINUTE;
    } else {
      const sameDay = elapsedDays < 1;
      const computeStab = (rt: FSRSRating): number =>
        sameDay
          ? shortTermStability(card.stability, rt, w)
          : nextRecallStability(card.difficulty, card.stability, r, rt, w);

      newStability = computeStab(rating);
      const hardS = computeStab(2);
      const goodS = computeStab(3);
      const easyS = computeStab(4);

      const hardInterval = nextInterval(
        hardS,
        params.requestRetention,
        params.maximumInterval
      );
      const goodInterval = Math.max(
        hardInterval + 1,
        nextInterval(goodS, params.requestRetention, params.maximumInterval)
      );
      const easyInterval = Math.max(
        goodInterval + 1,
        nextInterval(easyS, params.requestRetention, params.maximumInterval)
      );

      if (rating === 2) {
        scheduledDays = hardInterval;
      } else if (rating === 3) {
        scheduledDays = goodInterval;
      } else {
        scheduledDays = easyInterval;
      }

      newState = 'review';
      nextDueMs = now.getTime() + scheduledDays * MS_PER_DAY;
    }
  }

  return {
    id: card.id,
    due: new Date(nextDueMs).toISOString(),
    stability: round4(newStability),
    difficulty: round4(newDifficulty),
    elapsedDays: round4(elapsedDays),
    scheduledDays,
    reps: card.reps + 1,
    lapses: newLapses,
    state: newState,
    lastReview: now.toISOString(),
  };
}

export function previewSchedule(
  card: FSRSCardState,
  now: Date = new Date(),
  paramsOverride?: Partial<FSRSParameters>
): Record<FSRSRating, FSRSCardState> {
  return {
    1: scheduleCard(card, 1, now, paramsOverride),
    2: scheduleCard(card, 2, now, paramsOverride),
    3: scheduleCard(card, 3, now, paramsOverride),
    4: scheduleCard(card, 4, now, paramsOverride),
  };
}
