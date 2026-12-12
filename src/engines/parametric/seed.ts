/**
 * Deterministic PRNG (Mulberry32) & Parametric Question Option Utilities
 * Ensures the same (templateId, seed) always produces the exact same Question,
 * while different seeds produce mathematically valid twin questions.
 */

import type { OptionKey, QuestionOption } from '../../types/curriculum';

export type Rng = () => number;

export function createRng(seed: number): Rng {
  let state = (seed >>> 0) || 1;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hashStringToSeed(input: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) || 1;
}

export function combineSeed(templateId: string, seed: number): number {
  const base = hashStringToSeed(templateId);
  return ((base ^ Math.imul(seed >>> 0, 2654435761)) >>> 0) || 1;
}

export function randInt(rng: Rng, min: number, max: number): number {
  return Math.floor(rng() * (max - min + 1)) + min;
}

export function pick<T>(rng: Rng, items: readonly T[]): T {
  const idx = Math.floor(rng() * items.length);
  return items[Math.min(idx, items.length - 1)];
}

export function shuffle<T>(rng: Rng, items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const OPTION_KEYS: readonly OptionKey[] = ['A', 'B', 'C', 'D', 'E'];

/**
 * Builds 5 strictly distinct multiple-choice options (A-E) deterministically shuffled,
 * and returns both the options array and the correct OptionKey.
 */
export function buildShuffledOptions(
  rng: Rng,
  correctText: string,
  distractorCandidates: string[],
  fallbackGenerator?: (index: number) => string,
): { options: QuestionOption[]; correctKey: OptionKey } {
  const unique = new Set<string>([correctText]);
  const distractors: string[] = [];

  for (const cand of distractorCandidates) {
    if (distractors.length >= 4) break;
    if (!unique.has(cand)) {
      unique.add(cand);
      distractors.push(cand);
    }
  }

  let attempt = 1;
  while (distractors.length < 4) {
    const fb = fallbackGenerator
      ? fallbackGenerator(attempt)
      : `${correctText} (${attempt})`;
    attempt++;
    if (!unique.has(fb)) {
      unique.add(fb);
      distractors.push(fb);
    }
  }

  const combined = shuffle(rng, [
    { text: correctText, isCorrect: true },
    ...distractors.map((text) => ({ text, isCorrect: false })),
  ]);

  let correctKey: OptionKey = 'A';
  const options: QuestionOption[] = combined.map((item, idx) => {
    const key = OPTION_KEYS[idx];
    if (item.isCorrect) {
      correctKey = key;
    }
    return { key, text: item.text };
  });

  return { options, correctKey };
}

/**
 * Helper to create numeric options with guaranteed unique values & clean formatting.
 */
export function buildNumericOptions(
  rng: Rng,
  correctValue: number,
  candidateOffsets: number[],
  format: (n: number) => string = (n) => String(Number(n.toFixed(2))),
  allowNegative = true,
): { options: QuestionOption[]; correctKey: OptionKey } {
  const correctText = format(correctValue);
  const distractors: string[] = [];
  for (const off of candidateOffsets) {
    const val = correctValue + off;
    if (!allowNegative && val <= 0) continue;
    distractors.push(format(val));
  }
  return buildShuffledOptions(rng, correctText, distractors, (idx) => {
    const step = idx % 2 === 0 ? idx : -idx;
    const candidate = !allowNegative && correctValue + step <= 0 ? correctValue + idx + 2 : correctValue + step;
    return format(candidate);
  });
}

export function deriveTwinSeed(excludeSeed: number, salt = 1): number {
  const mixed = ((excludeSeed + 7919 * salt) ^ 0x9e3779b9) >>> 0;
  return mixed === (excludeSeed >>> 0) ? (mixed + 1) >>> 0 : mixed || 1337;
}
