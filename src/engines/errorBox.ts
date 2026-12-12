import type {
  DifficultyTier,
  ErrorBoxEntry,
  ErrorBoxStatus,
  ExamAttemptAnswer,
  FSRSRating,
  Grade,
  MistakeReason,
  OptionKey,
  Question,
  SubjectId,
} from '../types';
import { deleteItem, getAllItems, getItem, putItem } from '../storage/indexedDb';
import { createEmptyCard, isCardDue, scheduleCard } from './fsrs';

export interface ErrorBoxFilter {
  grade?: Grade;
  subjectId?: SubjectId;
  unitId?: string;
  topicId?: string;
  kazanimCode?: string;
  difficulty?: DifficultyTier;
  status?: ErrorBoxStatus;
  reason?: MistakeReason;
}

export interface ErrorBoxStats {
  total: number;
  active: number;
  resolved: number;
  mastered: number;
  dueCount: number;
  byReason: Record<MistakeReason | 'belirtilmedi', number>;
  bySubject: Partial<Record<SubjectId, number>>;
  byDifficulty: Record<DifficultyTier, number>;
}

export function makeErrorBoxEntryId(questionId: string): string {
  return `err_${questionId}`;
}

export function createErrorBoxEntry(
  question: Question,
  wrongAnswer: OptionKey | null,
  reason?: MistakeReason,
  note?: string,
  now: Date = new Date()
): ErrorBoxEntry {
  const id = makeErrorBoxEntryId(question.id);
  const iso = now.toISOString();
  return {
    id,
    questionId: question.id,
    grade: question.grade,
    subjectId: question.subjectId,
    unitId: question.unitId,
    topicId: question.topicId,
    kazanimCode: question.kazanimCode,
    difficulty: question.difficulty,
    wrongAnswer,
    correctKey: question.correctKey,
    reason,
    note,
    status: 'active',
    attempts: 1,
    addedAt: iso,
    updatedAt: iso,
    fsrs: createEmptyCard(id, now),
  };
}

export async function recordMistake(
  question: Question,
  wrongAnswer: OptionKey | null,
  options?: { reason?: MistakeReason; note?: string; now?: Date }
): Promise<ErrorBoxEntry> {
  const now = options?.now ?? new Date();
  const id = makeErrorBoxEntryId(question.id);
  const existing = await getItem('errorBox', id);

  if (existing) {
    const updated: ErrorBoxEntry = {
      ...existing,
      wrongAnswer,
      reason: options?.reason ?? existing.reason,
      note: options?.note ?? existing.note,
      status: 'active',
      resolvedAt: undefined,
      attempts: existing.attempts + 1,
      updatedAt: now.toISOString(),
      fsrs: scheduleCard(existing.fsrs, 1, now),
    };
    return putItem('errorBox', updated);
  }

  const entry = createErrorBoxEntry(
    question,
    wrongAnswer,
    options?.reason,
    options?.note,
    now
  );
  return putItem('errorBox', entry);
}

export async function recordExamMistakes(
  questions: Question[],
  answers: Record<string, ExamAttemptAnswer>,
  now: Date = new Date()
): Promise<ErrorBoxEntry[]> {
  const recorded: ErrorBoxEntry[] = [];
  for (const question of questions) {
    const ans = answers[question.id];
    const isBlank = !ans || ans.isBlank || ans.selectedKey === null;
    const isWrong = ans ? !ans.isCorrect && !isBlank : false;

    if (isBlank || isWrong) {
      const entry = await recordMistake(
        question,
        ans?.selectedKey ?? null,
        { now }
      );
      recorded.push(entry);
    }
  }
  return recorded;
}

export async function reviewErrorEntry(
  entryId: string,
  rating: FSRSRating,
  options?: { reason?: MistakeReason; note?: string; now?: Date }
): Promise<ErrorBoxEntry | undefined> {
  const existing = await getItem('errorBox', entryId);
  if (!existing) return undefined;

  const now = options?.now ?? new Date();
  const nextFsrs = scheduleCard(existing.fsrs, rating, now);

  let nextStatus: ErrorBoxStatus = existing.status;
  let resolvedAt = existing.resolvedAt;

  if (rating === 1) {
    nextStatus = 'active';
    resolvedAt = undefined;
  } else if (
    rating >= 3 &&
    nextFsrs.reps >= 2 &&
    (nextFsrs.stability >= 10 || nextFsrs.scheduledDays >= 14)
  ) {
    nextStatus = 'mastered';
    resolvedAt = now.toISOString();
  } else if (rating === 4 && nextFsrs.scheduledDays >= 7) {
    nextStatus = 'resolved';
    resolvedAt = now.toISOString();
  }

  const updated: ErrorBoxEntry = {
    ...existing,
    reason: options?.reason ?? existing.reason,
    note: options?.note ?? existing.note,
    status: nextStatus,
    resolvedAt,
    attempts: existing.attempts + 1,
    updatedAt: now.toISOString(),
    fsrs: nextFsrs,
  };

  return putItem('errorBox', updated);
}

export async function updateErrorEntryMeta(
  entryId: string,
  meta: { reason?: MistakeReason; note?: string },
  now: Date = new Date()
): Promise<ErrorBoxEntry | undefined> {
  const existing = await getItem('errorBox', entryId);
  if (!existing) return undefined;
  const updated: ErrorBoxEntry = {
    ...existing,
    reason: meta.reason !== undefined ? meta.reason : existing.reason,
    note: meta.note !== undefined ? meta.note : existing.note,
    updatedAt: now.toISOString(),
  };
  return putItem('errorBox', updated);
}

export async function resolveErrorEntry(
  entryId: string,
  mastered = false,
  now: Date = new Date()
): Promise<ErrorBoxEntry | undefined> {
  const existing = await getItem('errorBox', entryId);
  if (!existing) return undefined;
  const iso = now.toISOString();
  const updated: ErrorBoxEntry = {
    ...existing,
    status: mastered ? 'mastered' : 'resolved',
    resolvedAt: iso,
    updatedAt: iso,
  };
  return putItem('errorBox', updated);
}

export async function reopenErrorEntry(
  entryId: string,
  now: Date = new Date()
): Promise<ErrorBoxEntry | undefined> {
  const existing = await getItem('errorBox', entryId);
  if (!existing) return undefined;
  const updated: ErrorBoxEntry = {
    ...existing,
    status: 'active',
    resolvedAt: undefined,
    updatedAt: now.toISOString(),
    fsrs: {
      ...existing.fsrs,
      due: now.toISOString(),
    },
  };
  return putItem('errorBox', updated);
}

export async function removeErrorEntry(entryId: string): Promise<void> {
  await deleteItem('errorBox', entryId);
}

export function filterErrorBoxEntries(
  entries: ErrorBoxEntry[],
  filter?: ErrorBoxFilter
): ErrorBoxEntry[] {
  if (!filter) return [...entries];
  return entries.filter((entry) => {
    if (filter.grade !== undefined && entry.grade !== filter.grade) return false;
    if (filter.subjectId !== undefined && entry.subjectId !== filter.subjectId)
      return false;
    if (filter.unitId !== undefined && entry.unitId !== filter.unitId) return false;
    if (filter.topicId !== undefined && entry.topicId !== filter.topicId)
      return false;
    if (
      filter.kazanimCode !== undefined &&
      entry.kazanimCode !== filter.kazanimCode
    )
      return false;
    if (filter.difficulty !== undefined && entry.difficulty !== filter.difficulty)
      return false;
    if (filter.status !== undefined && entry.status !== filter.status) return false;
    if (filter.reason !== undefined && entry.reason !== filter.reason) return false;
    return true;
  });
}

export function computeDueErrorQueue(
  entries: ErrorBoxEntry[],
  filter?: ErrorBoxFilter,
  now: Date = new Date()
): ErrorBoxEntry[] {
  const filtered = filterErrorBoxEntries(entries, filter).filter(
    (entry) => entry.status === 'active' && isCardDue(entry.fsrs, now)
  );
  return filtered.sort((a, b) => Date.parse(a.fsrs.due) - Date.parse(b.fsrs.due));
}

export async function getAllErrorBoxEntries(
  filter?: ErrorBoxFilter
): Promise<ErrorBoxEntry[]> {
  const all = await getAllItems('errorBox');
  return filterErrorBoxEntries(all, filter);
}

export async function getDueErrorBoxEntries(
  filter?: ErrorBoxFilter,
  now: Date = new Date()
): Promise<ErrorBoxEntry[]> {
  const all = await getAllItems('errorBox');
  return computeDueErrorQueue(all, filter, now);
}

export function getErrorBoxStats(
  entries: ErrorBoxEntry[],
  now: Date = new Date()
): ErrorBoxStats {
  const byReason: ErrorBoxStats['byReason'] = {
    islem_hatasi: 0,
    bilgi_eksikligi: 0,
    dikkat: 0,
    sure: 0,
    diger: 0,
    belirtilmedi: 0,
  };
  const bySubject: Partial<Record<SubjectId, number>> = {};
  const byDifficulty: Record<DifficultyTier, number> = {
    kazanim: 0,
    standart: 0,
    yeni_nesil: 0,
    derece: 0,
  };

  let active = 0;
  let resolved = 0;
  let mastered = 0;
  let dueCount = 0;

  for (const entry of entries) {
    if (entry.status === 'active') {
      active += 1;
      if (isCardDue(entry.fsrs, now)) {
        dueCount += 1;
      }
    } else if (entry.status === 'resolved') {
      resolved += 1;
    } else {
      mastered += 1;
    }

    const reasonKey = entry.reason ?? 'belirtilmedi';
    byReason[reasonKey] += 1;
    bySubject[entry.subjectId] = (bySubject[entry.subjectId] ?? 0) + 1;
    byDifficulty[entry.difficulty] += 1;
  }

  return {
    total: entries.length,
    active,
    resolved,
    mastered,
    dueCount,
    byReason,
    bySubject,
    byDifficulty,
  };
}
