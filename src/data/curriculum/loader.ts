import type {
  Grade,
  SubjectCurriculum,
  SubjectId,
  TopicContent,
  UnitContent,
} from '../../types/curriculum';

const MAX_CACHED_GRADES = 2;

const gradeCache = new Map<Grade, SubjectCurriculum[]>();
const inflightLoads = new Map<Grade, Promise<SubjectCurriculum[]>>();

function touchCache(grade: Grade, data: SubjectCurriculum[]): void {
  if (gradeCache.has(grade)) {
    gradeCache.delete(grade);
  }
  gradeCache.set(grade, data);

  while (gradeCache.size > MAX_CACHED_GRADES) {
    const oldestKey = gradeCache.keys().next().value;
    if (oldestKey !== undefined) {
      gradeCache.delete(oldestKey);
    } else {
      break;
    }
  }
}

async function importGradeModule(grade: Grade): Promise<SubjectCurriculum[]> {
  if (grade === 9) {
    const mod = await import('./grade9');
    return mod.grade9Curriculum;
  }
  if (grade === 10) {
    const mod = await import('./grade10');
    return mod.grade10Curriculum;
  }
  const mod = await import('./grade11');
  return mod.grade11Curriculum;
}

export async function loadGradeCurriculum(
  grade: Grade,
): Promise<SubjectCurriculum[]> {
  const cached = gradeCache.get(grade);
  if (cached) {
    touchCache(grade, cached);
    return cached;
  }

  const pending = inflightLoads.get(grade);
  if (pending) {
    return pending;
  }

  const promise = importGradeModule(grade)
    .then((data) => {
      touchCache(grade, data);
      inflightLoads.delete(grade);
      return data;
    })
    .catch((err) => {
      inflightLoads.delete(grade);
      throw err;
    });

  inflightLoads.set(grade, promise);
  return promise;
}

export async function loadSubjectCurriculum(
  grade: Grade,
  subjectId: SubjectId,
): Promise<SubjectCurriculum | undefined> {
  const subjects = await loadGradeCurriculum(grade);
  return subjects.find((s) => s.id === subjectId);
}

export async function loadTopicById(
  grade: Grade,
  subjectId: SubjectId,
  topicId: string,
): Promise<
  { subject: SubjectCurriculum; unit: UnitContent; topic: TopicContent } | undefined
> {
  const subject = await loadSubjectCurriculum(grade, subjectId);
  if (!subject) return undefined;

  for (const unit of subject.units) {
    const topic = unit.topics.find((t) => t.id === topicId);
    if (topic) {
      return { subject, unit, topic };
    }
  }
  return undefined;
}

export function clearCurriculumMemoryCache(): void {
  gradeCache.clear();
  inflightLoads.clear();
}

export function getLoadedGradesInCache(): Grade[] {
  return Array.from(gradeCache.keys());
}
