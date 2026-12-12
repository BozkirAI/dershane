import { useCallback, useEffect, useMemo, useState } from 'react';
import type {
  ErrorBoxEntry,
  FSRSRating,
  MistakeReason,
  OptionKey,
  Question,
} from '../types';
import {
  computeDueErrorQueue,
  getAllErrorBoxEntries,
  getErrorBoxStats,
  recordMistake,
  removeErrorEntry,
  reopenErrorEntry,
  resolveErrorEntry,
  reviewErrorEntry,
  updateErrorEntryMeta,
  type ErrorBoxFilter,
  type ErrorBoxStats,
} from '../engines/errorBox';

export interface UseErrorBoxReturn {
  entries: ErrorBoxEntry[];
  dueQueue: ErrorBoxEntry[];
  stats: ErrorBoxStats;
  isLoading: boolean;
  refresh: () => Promise<void>;
  addMistake: (
    question: Question,
    wrongAnswer: OptionKey | null,
    options?: { reason?: MistakeReason; note?: string }
  ) => Promise<ErrorBoxEntry>;
  reviewEntry: (
    entryId: string,
    rating: FSRSRating,
    options?: { reason?: MistakeReason; note?: string }
  ) => Promise<ErrorBoxEntry | undefined>;
  updateMeta: (
    entryId: string,
    meta: { reason?: MistakeReason; note?: string }
  ) => Promise<ErrorBoxEntry | undefined>;
  resolveEntry: (
    entryId: string,
    mastered?: boolean
  ) => Promise<ErrorBoxEntry | undefined>;
  reopenEntry: (entryId: string) => Promise<ErrorBoxEntry | undefined>;
  deleteEntry: (entryId: string) => Promise<void>;
}

export function useErrorBox(filter?: ErrorBoxFilter): UseErrorBoxReturn {
  const [entries, setEntries] = useState<ErrorBoxEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const filterKey = JSON.stringify(filter ?? {});

  const refresh = useCallback(async () => {
    setIsLoading(true);
    try {
      const loaded = await getAllErrorBoxEntries(filter);
      setEntries(loaded);
    } finally {
      setIsLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterKey]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const dueQueue = useMemo(() => computeDueErrorQueue(entries), [entries]);
  const stats = useMemo(() => getErrorBoxStats(entries), [entries]);

  const addMistake = useCallback(
    async (
      question: Question,
      wrongAnswer: OptionKey | null,
      options?: { reason?: MistakeReason; note?: string }
    ) => {
      const entry = await recordMistake(question, wrongAnswer, options);
      await refresh();
      return entry;
    },
    [refresh]
  );

  const reviewEntry = useCallback(
    async (
      entryId: string,
      rating: FSRSRating,
      options?: { reason?: MistakeReason; note?: string }
    ) => {
      const updated = await reviewErrorEntry(entryId, rating, options);
      await refresh();
      return updated;
    },
    [refresh]
  );

  const updateMeta = useCallback(
    async (entryId: string, meta: { reason?: MistakeReason; note?: string }) => {
      const updated = await updateErrorEntryMeta(entryId, meta);
      await refresh();
      return updated;
    },
    [refresh]
  );

  const resolveEntry = useCallback(
    async (entryId: string, mastered = false) => {
      const updated = await resolveErrorEntry(entryId, mastered);
      await refresh();
      return updated;
    },
    [refresh]
  );

  const reopenEntry = useCallback(
    async (entryId: string) => {
      const updated = await reopenErrorEntry(entryId);
      await refresh();
      return updated;
    },
    [refresh]
  );

  const deleteEntry = useCallback(
    async (entryId: string) => {
      await removeErrorEntry(entryId);
      await refresh();
    },
    [refresh]
  );

  return {
    entries,
    dueQueue,
    stats,
    isLoading,
    refresh,
    addMistake,
    reviewEntry,
    updateMeta,
    resolveEntry,
    reopenEntry,
    deleteEntry,
  };
}
