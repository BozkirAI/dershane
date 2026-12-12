import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Flashcard, FSRSCardState, FSRSRating } from '../types';
import { getAllItems } from '../storage/indexedDb';
import {
  buildFlashcardQueue,
  filterFlashcards,
  getFlashcardRetentionStats,
  submitFlashcardReview,
  type FlashcardFilter,
  type FlashcardRetentionStats,
  type FlashcardWithState,
} from '../engines/flashcards';

export interface UseFlashcardsOptions {
  filter?: FlashcardFilter;
  newCardLimit?: number;
  reviewLimit?: number;
}

export interface UseFlashcardsReturn {
  queue: FlashcardWithState[];
  currentCard: FlashcardWithState | null;
  stats: FlashcardRetentionStats;
  isLoading: boolean;
  submitReview: (cardId: string, rating: FSRSRating) => Promise<FSRSCardState>;
  refresh: () => Promise<void>;
}

export function useFlashcards(
  cards: Flashcard[],
  options?: UseFlashcardsOptions
): UseFlashcardsReturn {
  const [states, setStates] = useState<FSRSCardState[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const refresh = useCallback(async () => {
    setIsLoading(true);
    try {
      const loaded = await getAllItems('flashcardStates');
      setStates(loaded);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const filteredCards = useMemo(
    () => filterFlashcards(cards, options?.filter),
    [cards, options?.filter]
  );

  const queue = useMemo(
    () =>
      buildFlashcardQueue(filteredCards, states, {
        newCardLimit: options?.newCardLimit,
        reviewLimit: options?.reviewLimit,
      }),
    [filteredCards, states, options?.newCardLimit, options?.reviewLimit]
  );

  const stats = useMemo(
    () => getFlashcardRetentionStats(filteredCards, states),
    [filteredCards, states]
  );

  const submitReview = useCallback(
    async (cardId: string, rating: FSRSRating) => {
      const nextState = await submitFlashcardReview(cardId, rating);
      setStates((prev) => {
        const filtered = prev.filter((s) => s.id !== cardId);
        return [...filtered, nextState];
      });
      return nextState;
    },
    []
  );

  return {
    queue,
    currentCard: queue[0] ?? null,
    stats,
    isLoading,
    submitReview,
    refresh,
  };
}
