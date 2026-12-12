import type {
  DifficultyTier,
  ExamAttemptAnswer,
  OptionKey,
  OptionSwitchEvent,
  OptionSwitchType,
  Question,
  QuestionTelemetry,
  SubjectId,
} from '../types';
import { getAllItems, putItem, putMany } from '../storage/indexedDb';

/**
 * Thresholds (in ms) beyond which spending time on a single question triggers a speed anomaly warning.
 */
export const SPEED_ANOMALY_THRESHOLDS_MS: Record<DifficultyTier, number> = {
  kazanim: 150_000,
  standart: 180_000,
  yeni_nesil: 240_000,
  derece: 300_000,
};

export function isSpeedAnomaly(
  difficulty: DifficultyTier,
  timeMs: number
): boolean {
  return timeMs > SPEED_ANOMALY_THRESHOLDS_MS[difficulty];
}

export function classifyOptionSwitch(
  from: OptionKey,
  to: OptionKey,
  correctKey: OptionKey
): OptionSwitchType {
  if (from === correctKey && to !== correctKey) {
    return 'correct_to_wrong';
  }
  if (from !== correctKey && to === correctKey) {
    return 'wrong_to_correct';
  }
  return 'wrong_to_wrong';
}

interface InternalQuestionState {
  selectedKey: OptionKey | null;
  accumulatedMs: number;
  activeStartedAtMs: number | null;
  optionSwitches: OptionSwitchEvent[];
  flagged: boolean;
}

/**
 * Headless per-question timing & option-switch tracker for exams and quizzes.
 */
export class QuestionTimerTracker {
  private readonly states = new Map<string, InternalQuestionState>();
  private activeQuestionId: string | null = null;

  private ensureState(questionId: string): InternalQuestionState {
    let state = this.states.get(questionId);
    if (!state) {
      state = {
        selectedKey: null,
        accumulatedMs: 0,
        activeStartedAtMs: null,
        optionSwitches: [],
        flagged: false,
      };
      this.states.set(questionId, state);
    }
    return state;
  }

  enterQuestion(questionId: string, nowMs: number = Date.now()): void {
    if (this.activeQuestionId && this.activeQuestionId !== questionId) {
      this.leaveActiveQuestion(nowMs);
    }
    const state = this.ensureState(questionId);
    if (state.activeStartedAtMs === null) {
      state.activeStartedAtMs = nowMs;
    }
    this.activeQuestionId = questionId;
  }

  leaveActiveQuestion(nowMs: number = Date.now()): void {
    if (!this.activeQuestionId) return;
    const state = this.states.get(this.activeQuestionId);
    if (state && state.activeStartedAtMs !== null) {
      state.accumulatedMs += Math.max(0, nowMs - state.activeStartedAtMs);
      state.activeStartedAtMs = null;
    }
    this.activeQuestionId = null;
  }

  getElapsedMs(questionId: string, nowMs: number = Date.now()): number {
    const state = this.states.get(questionId);
    if (!state) return 0;
    const live =
      state.activeStartedAtMs !== null
        ? Math.max(0, nowMs - state.activeStartedAtMs)
        : 0;
    return state.accumulatedMs + live;
  }

  selectOption(
    question: Question,
    optionKey: OptionKey | null,
    nowMs: number = Date.now()
  ): ExamAttemptAnswer {
    const state = this.ensureState(question.id);
    const prevKey = state.selectedKey;

    if (prevKey !== null && optionKey !== null && prevKey !== optionKey) {
      state.optionSwitches.push({
        from: prevKey,
        to: optionKey,
        atMs: this.getElapsedMs(question.id, nowMs),
        type: classifyOptionSwitch(prevKey, optionKey, question.correctKey),
      });
    }

    state.selectedKey = optionKey;
    return this.buildAttemptAnswer(question, nowMs);
  }

  toggleFlag(questionId: string): boolean {
    const state = this.ensureState(questionId);
    state.flagged = !state.flagged;
    return state.flagged;
  }

  buildAttemptAnswer(
    question: Question,
    nowMs: number = Date.now()
  ): ExamAttemptAnswer {
    const state = this.ensureState(question.id);
    const isBlank = state.selectedKey === null;
    const isCorrect = !isBlank && state.selectedKey === question.correctKey;
    return {
      questionId: question.id,
      selectedKey: state.selectedKey,
      isCorrect,
      isBlank,
      timeMs: this.getElapsedMs(question.id, nowMs),
      optionSwitches: [...state.optionSwitches],
      flagged: state.flagged,
    };
  }

  finalizeAll(
    questions: Question[],
    nowMs: number = Date.now()
  ): Record<string, ExamAttemptAnswer> {
    this.leaveActiveQuestion(nowMs);
    const result: Record<string, ExamAttemptAnswer> = {};
    for (const q of questions) {
      result[q.id] = this.buildAttemptAnswer(q, nowMs);
    }
    return result;
  }
}

export function buildQuestionTelemetry(
  question: Question,
  answer: ExamAttemptAnswer,
  sessionId?: string,
  now: Date = new Date()
): QuestionTelemetry {
  const id = `tel_${sessionId ?? 'solo'}_${question.id}_${now.getTime()}`;
  return {
    id,
    sessionId,
    questionId: question.id,
    grade: question.grade,
    subjectId: question.subjectId,
    unitId: question.unitId,
    topicId: question.topicId,
    kazanimCode: question.kazanimCode,
    difficulty: question.difficulty,
    timeMs: answer.timeMs,
    optionSwitches: [...answer.optionSwitches],
    isCorrect: answer.isCorrect,
    isBlank: answer.isBlank,
    speedAnomaly: isSpeedAnomaly(question.difficulty, answer.timeMs),
    recordedAt: now.toISOString(),
  };
}

export async function recordTelemetryItem(
  item: QuestionTelemetry
): Promise<QuestionTelemetry> {
  return putItem('telemetry', item);
}

export async function recordTelemetryBatch(
  items: QuestionTelemetry[]
): Promise<number> {
  return putMany('telemetry', items);
}

export async function getAllTelemetry(): Promise<QuestionTelemetry[]> {
  return getAllItems('telemetry');
}

export type MasteryBand = 'kritik' | 'gelismeli' | 'iyi' | 'ustun';

export interface KazanimXRayItem {
  key: string;
  kazanimCode?: string;
  topicId: string;
  subjectId: SubjectId;
  total: number;
  correct: number;
  wrong: number;
  blank: number;
  accuracyPercent: number;
  avgTimeMs: number;
  speedAnomalyCount: number;
  correctToWrongSwitches: number;
  wrongToCorrectSwitches: number;
  wrongToWrongSwitches: number;
  masteryBand: MasteryBand;
}

export interface KazanimXRayReport {
  totalAttempts: number;
  overallAccuracyPercent: number;
  averageTimeMs: number;
  speedAnomalyCount: number;
  switchSummary: {
    correctToWrong: number;
    wrongToCorrect: number;
    wrongToWrong: number;
  };
  byKazanim: KazanimXRayItem[];
  byTopic: KazanimXRayItem[];
  weakestKazanimlar: KazanimXRayItem[];
  weakestTopics: KazanimXRayItem[];
}

function classifyBand(accuracyPercent: number): MasteryBand {
  if (accuracyPercent < 45) return 'kritik';
  if (accuracyPercent < 70) return 'gelismeli';
  if (accuracyPercent < 85) return 'iyi';
  return 'ustun';
}

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

function aggregateGroup(
  records: QuestionTelemetry[],
  keyExtractor: (rec: QuestionTelemetry) => string,
  includeKazanimCode: boolean
): KazanimXRayItem[] {
  const groups = new Map<string, QuestionTelemetry[]>();
  for (const rec of records) {
    const key = keyExtractor(rec);
    const list = groups.get(key) ?? [];
    list.push(rec);
    groups.set(key, list);
  }

  const items: KazanimXRayItem[] = [];
  for (const [key, list] of groups.entries()) {
    const first = list[0];
    let correct = 0;
    let wrong = 0;
    let blank = 0;
    let totalTimeMs = 0;
    let speedAnomalyCount = 0;
    let c2w = 0;
    let w2c = 0;
    let w2w = 0;

    for (const rec of list) {
      if (rec.isBlank) blank += 1;
      else if (rec.isCorrect) correct += 1;
      else wrong += 1;

      totalTimeMs += rec.timeMs;
      if (rec.speedAnomaly || isSpeedAnomaly(rec.difficulty, rec.timeMs)) {
        speedAnomalyCount += 1;
      }
      for (const sw of rec.optionSwitches) {
        if (sw.type === 'correct_to_wrong') c2w += 1;
        else if (sw.type === 'wrong_to_correct') w2c += 1;
        else w2w += 1;
      }
    }

    const total = list.length;
    const accuracyPercent = total > 0 ? round2((correct / total) * 100) : 0;
    items.push({
      key,
      kazanimCode: includeKazanimCode ? first.kazanimCode : undefined,
      topicId: first.topicId,
      subjectId: first.subjectId,
      total,
      correct,
      wrong,
      blank,
      accuracyPercent,
      avgTimeMs: total > 0 ? Math.round(totalTimeMs / total) : 0,
      speedAnomalyCount,
      correctToWrongSwitches: c2w,
      wrongToCorrectSwitches: w2c,
      wrongToWrongSwitches: w2w,
      masteryBand: classifyBand(accuracyPercent),
    });
  }

  return items.sort((a, b) => {
    if (a.accuracyPercent !== b.accuracyPercent) {
      return a.accuracyPercent - b.accuracyPercent;
    }
    return b.avgTimeMs - a.avgTimeMs;
  });
}

/**
 * Kazanım Röntgeni: analyzes accuracy, speed anomalies, and option-switch patterns
 * by kazanimCode and topicId to surface weakest sub-outcomes.
 */
export function buildKazanimXRay(
  records: QuestionTelemetry[],
  weakestLimit = 5
): KazanimXRayReport {
  const byKazanim = aggregateGroup(records, (r) => r.kazanimCode, true);
  const byTopic = aggregateGroup(records, (r) => r.topicId, false);

  let totalCorrect = 0;
  let totalTimeMs = 0;
  let speedAnomalyCount = 0;
  let c2w = 0;
  let w2c = 0;
  let w2w = 0;

  for (const rec of records) {
    if (rec.isCorrect) totalCorrect += 1;
    totalTimeMs += rec.timeMs;
    if (rec.speedAnomaly || isSpeedAnomaly(rec.difficulty, rec.timeMs)) {
      speedAnomalyCount += 1;
    }
    for (const sw of rec.optionSwitches) {
      if (sw.type === 'correct_to_wrong') c2w += 1;
      else if (sw.type === 'wrong_to_correct') w2c += 1;
      else w2w += 1;
    }
  }

  const totalAttempts = records.length;

  return {
    totalAttempts,
    overallAccuracyPercent:
      totalAttempts > 0 ? round2((totalCorrect / totalAttempts) * 100) : 0,
    averageTimeMs:
      totalAttempts > 0 ? Math.round(totalTimeMs / totalAttempts) : 0,
    speedAnomalyCount,
    switchSummary: {
      correctToWrong: c2w,
      wrongToCorrect: w2c,
      wrongToWrong: w2w,
    },
    byKazanim,
    byTopic,
    weakestKazanimlar: byKazanim.slice(0, weakestLimit),
    weakestTopics: byTopic.slice(0, weakestLimit),
  };
}
