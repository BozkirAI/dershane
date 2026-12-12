import type {
  Flashcard,
  Grade,
  OpenEndedQuestion,
  Question,
  SubjectCurriculum,
  SubjectId,
  TopicContent,
  UnitContent,
} from '../../types/curriculum';
import { grade9Curriculum } from './grade9';
import { grade10Curriculum } from './grade10';
import { grade11Curriculum } from './grade11';

export { grade9Curriculum, grade10Curriculum, grade11Curriculum };
export {
  clearCurriculumMemoryCache,
  getLoadedGradesInCache,
  loadGradeCurriculum,
  loadSubjectCurriculum,
  loadTopicById,
} from './loader';

export const curriculumByGrade: Record<Grade, SubjectCurriculum[]> = {
  9: grade9Curriculum,
  10: grade10Curriculum,
  11: grade11Curriculum,
};

export const allCurricula: SubjectCurriculum[] = [
  ...grade9Curriculum,
  ...grade10Curriculum,
  ...grade11Curriculum,
];

export function getCurriculumByGrade(grade: Grade): SubjectCurriculum[] {
  return curriculumByGrade[grade] ?? [];
}

export function getSubjectCurriculum(
  grade: Grade,
  subjectId: SubjectId,
): SubjectCurriculum | undefined {
  return getCurriculumByGrade(grade).find((subject) => subject.id === subjectId);
}

export function getTopicById(
  grade: Grade,
  subjectId: SubjectId,
  topicId: string,
): { subject: SubjectCurriculum; unit: UnitContent; topic: TopicContent } | undefined {
  const subject = getSubjectCurriculum(grade, subjectId);
  if (!subject) return undefined;

  for (const unit of subject.units) {
    const topic = unit.topics.find((t) => t.id === topicId);
    if (topic) {
      return { subject, unit, topic };
    }
  }
  return undefined;
}

export function getAllQuestions(): Question[] {
  return allCurricula.flatMap((subject) => subject.questions);
}

export function getAllOpenEndedQuestions(): OpenEndedQuestion[] {
  return allCurricula.flatMap((subject) => subject.openEndedQuestions);
}

export function getAllFlashcards(): Flashcard[] {
  return allCurricula.flatMap((subject) => subject.flashcards);
}
