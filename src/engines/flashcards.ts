import type {
  Flashcard,
  FSRSCardState,
  FSRSRating,
  Grade,
  SubjectId,
} from '../types';
import { getAllItems, getItem, putItem } from '../storage/indexedDb';
import {
  createEmptyCard,
  getCardRetrievability,
  isCardDue,
  scheduleCard,
} from './fsrs';

export interface FlashcardFilter {
  grade?: Grade;
  subjectId?: SubjectId;
  unitId?: string;
  topicId?: string;
  tags?: string[];
}

export interface FlashcardWithState {
  card: Flashcard;
  state: FSRSCardState;
  isNew: boolean;
  isDue: boolean;
  retrievability: number;
}

export interface FlashcardQueueOptions {
  filter?: FlashcardFilter;
  newCardLimit?: number;
  reviewLimit?: number;
  now?: Date;
}

export interface FlashcardRetentionStats {
  totalCards: number;
  seenCards: number;
  newCards: number;
  dueCards: number;
  learningCards: number;
  masteredCards: number;
  averageRetrievabilityPercent: number;
  averageStabilityDays: number;
}

export function filterFlashcards(
  cards: Flashcard[],
  filter?: FlashcardFilter
): Flashcard[] {
  if (!filter) return [...cards];
  return cards.filter((card) => {
    if (filter.grade !== undefined && card.grade !== filter.grade) return false;
    if (filter.subjectId !== undefined && card.subjectId !== filter.subjectId)
      return false;
    if (filter.unitId !== undefined && card.unitId !== filter.unitId) return false;
    if (filter.topicId !== undefined && card.topicId !== filter.topicId)
      return false;
    if (filter.tags && filter.tags.length > 0) {
      const cardTags = card.tags ?? [];
      const hasMatch = filter.tags.some((tag) => cardTags.includes(tag));
      if (!hasMatch) return false;
    }
    return true;
  });
}

function toStateMap(
  states: Map<string, FSRSCardState> | FSRSCardState[]
): Map<string, FSRSCardState> {
  if (states instanceof Map) return states;
  const map = new Map<string, FSRSCardState>();
  for (const s of states) {
    map.set(s.id, s);
  }
  return map;
}

export function buildFlashcardQueue(
  cards: Flashcard[],
  statesInput: Map<string, FSRSCardState> | FSRSCardState[],
  options?: FlashcardQueueOptions
): FlashcardWithState[] {
  const now = options?.now ?? new Date();
  const newLimit = options?.newCardLimit ?? 20;
  const reviewLimit = options?.reviewLimit ?? 100;
  const stateMap = toStateMap(statesInput);
  const filtered = filterFlashcards(cards, options?.filter);

  const dueQueue: FlashcardWithState[] = [];
  const newQueue: FlashcardWithState[] = [];

  for (const card of filtered) {
    const existing = stateMap.get(card.id);
    if (!existing || existing.state === 'new') {
      const state = existing ?? createEmptyCard(card.id, now);
      newQueue.push({
        card,
        state,
        isNew: true,
        isDue: true,
        retrievability: 0,
      });
    } else if (isCardDue(existing, now)) {
      dueQueue.push({
        card,
        state: existing,
        isNew: false,
        isDue: true,
        retrievability: getCardRetrievability(existing, now),
      });
    }
  }

  dueQueue.sort((a, b) => Date.parse(a.state.due) - Date.parse(b.state.due));

  return [
    ...dueQueue.slice(0, reviewLimit),
    ...newQueue.slice(0, newLimit),
  ];
}

export async function getFlashcardQueue(
  cards: Flashcard[],
  options?: FlashcardQueueOptions
): Promise<FlashcardWithState[]> {
  const states = await getAllItems('flashcardStates');
  return buildFlashcardQueue(cards, states, options);
}

export async function submitFlashcardReview(
  cardId: string,
  rating: FSRSRating,
  now: Date = new Date()
): Promise<FSRSCardState> {
  const existing = (await getItem('flashcardStates', cardId)) ?? createEmptyCard(cardId, now);
  const next = scheduleCard(existing, rating, now);
  return putItem('flashcardStates', next);
}

export async function getFlashcardState(
  cardId: string,
  now: Date = new Date()
): Promise<FSRSCardState> {
  return (await getItem('flashcardStates', cardId)) ?? createEmptyCard(cardId, now);
}

export function getFlashcardRetentionStats(
  cards: Flashcard[],
  statesInput: Map<string, FSRSCardState> | FSRSCardState[],
  now: Date = new Date()
): FlashcardRetentionStats {
  const stateMap = toStateMap(statesInput);
  let seenCards = 0;
  let newCards = 0;
  let dueCards = 0;
  let learningCards = 0;
  let masteredCards = 0;
  let sumRetrievability = 0;
  let sumStability = 0;

  for (const card of cards) {
    const state = stateMap.get(card.id);
    if (!state || state.state === 'new') {
      newCards += 1;
      continue;
    }

    seenCards += 1;
    sumRetrievability += getCardRetrievability(state, now);
    sumStability += state.stability;

    if (isCardDue(state, now)) {
      dueCards += 1;
    }

    if (state.state === 'learning' || state.state === 'relearning') {
      learningCards += 1;
    } else if (state.stability >= 21 || state.scheduledDays >= 21) {
      masteredCards += 1;
    }
  }

  return {
    totalCards: cards.length,
    seenCards,
    newCards,
    dueCards,
    learningCards,
    masteredCards,
    averageRetrievabilityPercent:
      seenCards > 0 ? Math.round((sumRetrievability / seenCards) * 10000) / 100 : 0,
    averageStabilityDays:
      seenCards > 0 ? Math.round((sumStability / seenCards) * 100) / 100 : 0,
  };
}
