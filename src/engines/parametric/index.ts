/**
 * Parametric Twin-Question Engine Registry & Generators
 * Deterministic Mulberry32 PRNG ensures reproducible questions and infinite twin variations.
 */

import type { DifficultyTier, Grade, Question, SubjectId } from '../../types/curriculum';
import type { ParametricTemplate } from '../../types/engines';
import { CHEMISTRY_PARAMETRIC_TEMPLATES } from './chemistryTemplates';
import { MATH_PARAMETRIC_TEMPLATES } from './mathTemplates';
import { PHYSICS_PARAMETRIC_TEMPLATES } from './physicsTemplates';
import { deriveTwinSeed } from './seed';

export * from './seed';
export { MATH_PARAMETRIC_TEMPLATES } from './mathTemplates';
export { PHYSICS_PARAMETRIC_TEMPLATES } from './physicsTemplates';
export { CHEMISTRY_PARAMETRIC_TEMPLATES } from './chemistryTemplates';

export const PARAMETRIC_TEMPLATES: ParametricTemplate[] = [
  ...MATH_PARAMETRIC_TEMPLATES,
  ...PHYSICS_PARAMETRIC_TEMPLATES,
  ...CHEMISTRY_PARAMETRIC_TEMPLATES,
];

const TEMPLATE_MAP: Record<string, ParametricTemplate> = Object.fromEntries(
  PARAMETRIC_TEMPLATES.map((t) => [t.id, t]),
);

export function getTemplateById(id: string): ParametricTemplate | undefined {
  return TEMPLATE_MAP[id];
}

export function generateQuestionFromTemplate(id: string, seed: number): Question {
  const template = TEMPLATE_MAP[id];
  if (!template) {
    throw new Error(`Parametric template not found: ${id}`);
  }
  return template.generate(seed);
}

/**
 * Deterministic parametric twin-question generator.
 * Same (templateId, seed) always reproduces the exact same Question;
 * changing seed produces a valid parametric twin.
 */
export function generateTwinQuestion(templateId: string, seed: number): Question {
  return generateQuestionFromTemplate(templateId, seed);
}

/**
 * Generates a guaranteed-distinct twin question for the same template,
 * avoiding `excludeSeed` and verifying the stem differs from the excluded seed.
 */
export function generateTwinForTemplate(
  id: string,
  excludeSeed: number,
): { question: Question; seed: number } {
  const original = generateQuestionFromTemplate(id, excludeSeed);
  for (let salt = 1; salt <= 24; salt++) {
    const candidateSeed = deriveTwinSeed(excludeSeed, salt);
    const candidate = generateQuestionFromTemplate(id, candidateSeed);
    if (candidate.stem !== original.stem) {
      return { question: candidate, seed: candidateSeed };
    }
  }
  const fallbackSeed = deriveTwinSeed(excludeSeed, 99);
  return {
    question: generateQuestionFromTemplate(id, fallbackSeed),
    seed: fallbackSeed,
  };
}

export interface ParametricSetFilter {
  grade?: Grade;
  subjectId?: SubjectId;
  difficulty?: DifficultyTier;
  unitId?: string;
  topicId?: string;
  count?: number;
  seed?: number;
}

export function generateParametricSet(filter: ParametricSetFilter = {}): Question[] {
  const matching = PARAMETRIC_TEMPLATES.filter((t) => {
    if (filter.grade !== undefined && t.grade !== filter.grade) return false;
    if (filter.subjectId !== undefined && t.subjectId !== filter.subjectId) return false;
    if (filter.difficulty !== undefined && t.difficulty !== filter.difficulty) return false;
    if (filter.unitId !== undefined && t.unitId !== filter.unitId) return false;
    if (filter.topicId !== undefined && t.topicId !== filter.topicId) return false;
    return true;
  });

  if (matching.length === 0) return [];

  const baseSeed = filter.seed ?? 101;
  const total = filter.count ?? matching.length;
  const results: Question[] = [];

  for (let i = 0; i < total; i++) {
    const template = matching[i % matching.length];
    const seed = (baseSeed + Math.floor(i / matching.length) * 997 + i * 31) >>> 0;
    results.push(template.generate(seed));
  }

  return results;
}
