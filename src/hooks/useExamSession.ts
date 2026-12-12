import { useCallback, useMemo, useRef, useState } from 'react';
import type {
  ExamAttemptAnswer,
  ExamScoreSummary,
  ExamSession,
  OptionKey,
  Question,
} from '../types';
import {
  createExamSession,
  gradeAndCompleteExamSession,
  type GeneratedExam,
} from '../engines/examGenerator';
import {
  buildQuestionTelemetry,
  QuestionTimerTracker,
  recordTelemetryBatch,
} from '../engines/telemetry';
import { recordExamMistakes } from '../engines/errorBox';
import { recordAdaptiveOutcome } from '../engines/adaptive';

export interface UseExamSessionOptions {
  recordMistakesToErrorBox?: boolean;
  recordTelemetry?: boolean;
  updateAdaptiveRatings?: boolean;
}

export interface UseExamSessionReturn {
  session: ExamSession | null;
  questions: Question[];
  currentIndex: number;
  currentQuestion: Question | null;
  answers: Record<string, ExamAttemptAnswer>;
  summary: ExamScoreSummary | null;
  isCompleted: boolean;
  startExam: (generated: GeneratedExam) => ExamSession;
  goToQuestion: (index: number) => void;
  nextQuestion: () => void;
  prevQuestion: () => void;
  selectOption: (optionKey: OptionKey | null) => void;
  toggleFlag: () => void;
  finishExam: () => Promise<ExamSession | null>;
}

export function useExamSession(
  options?: UseExamSessionOptions
): UseExamSessionReturn {
  const trackerRef = useRef<QuestionTimerTracker>(new QuestionTimerTracker());
  const [session, setSession] = useState<ExamSession | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, ExamAttemptAnswer>>({});

  const currentQuestion = useMemo(
    () => questions[currentIndex] ?? null,
    [questions, currentIndex]
  );

  const startExam = useCallback((generated: GeneratedExam) => {
    const tracker = new QuestionTimerTracker();
    trackerRef.current = tracker;
    const newSession = createExamSession(generated);
    setSession(newSession);
    setQuestions(generated.questions);
    setCurrentIndex(0);
    setAnswers({});
    if (generated.questions.length > 0) {
      tracker.enterQuestion(generated.questions[0].id);
    }
    return newSession;
  }, []);

  const goToQuestion = useCallback(
    (index: number) => {
      if (index < 0 || index >= questions.length) return;
      trackerRef.current.enterQuestion(questions[index].id);
      setCurrentIndex(index);
    },
    [questions]
  );

  const nextQuestion = useCallback(() => {
    goToQuestion(currentIndex + 1);
  }, [currentIndex, goToQuestion]);

  const prevQuestion = useCallback(() => {
    goToQuestion(currentIndex - 1);
  }, [currentIndex, goToQuestion]);

  const selectOption = useCallback(
    (optionKey: OptionKey | null) => {
      if (!currentQuestion || !session || session.status === 'completed') return;
      const attempt = trackerRef.current.selectOption(currentQuestion, optionKey);
      setAnswers((prev) => ({
        ...prev,
        [currentQuestion.id]: attempt,
      }));
    },
    [currentQuestion, session]
  );

  const toggleFlag = useCallback(() => {
    if (!currentQuestion || !session || session.status === 'completed') return;
    trackerRef.current.toggleFlag(currentQuestion.id);
    const attempt = trackerRef.current.buildAttemptAnswer(currentQuestion);
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: attempt,
    }));
  }, [currentQuestion, session]);

  const finishExam = useCallback(async () => {
    if (!session || session.status === 'completed') {
      return session;
    }

    const finalAnswers = trackerRef.current.finalizeAll(questions);
    setAnswers(finalAnswers);

    const sessionWithAnswers: ExamSession = {
      ...session,
      answers: finalAnswers,
    };

    const completed = await gradeAndCompleteExamSession(
      sessionWithAnswers,
      questions,
      true
    );
    setSession(completed);

    if (options?.recordTelemetry !== false) {
      const telemetryBatch = questions.map((q) =>
        buildQuestionTelemetry(q, finalAnswers[q.id], completed.id)
      );
      await recordTelemetryBatch(telemetryBatch);
    }

    if (options?.recordMistakesToErrorBox !== false) {
      await recordExamMistakes(questions, finalAnswers);
    }

    if (options?.updateAdaptiveRatings !== false) {
      for (const q of questions) {
        const ans = finalAnswers[q.id];
        await recordAdaptiveOutcome(q, ans?.isCorrect ?? false, {
          isBlank: ans?.isBlank ?? true,
          timeMs: ans?.timeMs,
        });
      }
    }

    return completed;
  }, [
    session,
    questions,
    options?.recordTelemetry,
    options?.recordMistakesToErrorBox,
    options?.updateAdaptiveRatings,
  ]);

  return {
    session,
    questions,
    currentIndex,
    currentQuestion,
    answers,
    summary: session?.summary ?? null,
    isCompleted: session?.status === 'completed',
    startExam,
    goToQuestion,
    nextQuestion,
    prevQuestion,
    selectOption,
    toggleFlag,
    finishExam,
  };
}
