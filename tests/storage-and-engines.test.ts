import { describe, it, expect, beforeEach } from 'vitest';
import type {
  DifficultyTier,
  Flashcard,
  Grade,
  OpenEndedQuestion,
  Question,
  SubjectCurriculum,
  SubjectId,
} from '../src/types';
import { sanitizeSvgMarkup } from '../src/components/ui/SvgStage';
import {
  clearAllStores,
  clearMemoryLocalStorage,
  countItems,
  deleteItem,
  exportBackup,
  getAllItems,
  getItem,
  getUserPreferences,
  importBackup,
  isUsingMemoryFallback,
  putItem,
  queryByIndex,
  resetMemoryFallback,
  resetUserPreferences,
  serializeBackup,
  updateUserPreferences,
  validateBackup,
} from '../src/storage';
import {
  addQAAnswer,
  acceptQAAnswer,
  buildKazanimXRay,
  buildOpenEndedGradingPrompt,
  buildQuestionTelemetry,
  buildSubjectSkillTree,
  calculateExamScore,
  calculateRubricSelfGrade,
  classifyOptionSwitch,
  compareWeeklyResults,
  completeLocalDuelMatch,
  computePomodoroStats,
  computeRetrievability,
  createCommunityQuestionDraft,
  createEmptyCard,
  createExamSession,
  createInitialAdaptiveRating,
  createLocalDuelMatch,
  createOpenEndedSubmission,
  createQAItem,
  decodeDuelChallengeCode,
  decodeWeeklyResultCode,
  encodeWeeklyResultCode,
  estimateWeeklyPercentile,
  evaluateDiagnosticPlacement,
  evaluateOpenEndedWithByok,
  expectedSuccessProbability,
  exportDraftAsGitHubPR,
  exportQAPack,
  analyzeQuestionMistakeWithByok,
  analyzeStudyTelemetryWithByok,
  ByokRateLimitError,
  fetchOpenRouterFreeModels,
  generateBookletHtml,
  generateCustomExam,
  generateDuelChallengeCode,
  generateSarmalExam,
  generateWeeklyExam,
  getCachedOpenRouterFreeModels,
  getCardRetrievability,
  getDueErrorBoxEntries,
  getErrorBoxStats,
  getFlashcardQueue,
  getFlashcardRetentionStats,
  getIsoWeekInfo,
  getNextRecommendedSkillNode,
  gradeAndCompleteExamSession,
  importQAPack,
  isFreeOpenRouterModel,
  isSpeedAnomaly,
  nextInterval,
  normalizeOpenAiCompletionsUrl,
  pickNextFreeFallbackModel,
  PomodoroAudioMixer,
  PomodoroEngine,
  previewSchedule,
  QuestionTimerTracker,
  recordAdaptiveOutcome,
  recordExamMistakes,
  recordMistake,
  reopenErrorEntry,
  resolveErrorEntry,
  reviewErrorEntry,
  saveOpenEndedSubmission,
  scheduleCard,
  searchQAItems,
  simulateGhostBot,
  submitFlashcardReview,
  syncSubjectSkillTree,
  updateAdaptiveRating,
  updateErrorEntryMeta,
  upvoteCommunityDraft,
  validateByokEndpointUrl,
  validateCommunityQuestion,
  voteQAItem,
} from '../src/engines';

function makeQuestion(
  id: string,
  overrides: Partial<Question> = {},
): Question {
  const grade: Grade = overrides.grade ?? 9;
  const subjectId: SubjectId = overrides.subjectId ?? 'matematik';
  return {
    id,
    grade,
    curriculumVersion: grade === 11 ? 'eski_ayt' : 'maarif_2024',
    subjectId,
    unitId: overrides.unitId ?? `${subjectId}-u1`,
    topicId: overrides.topicId ?? `${subjectId}-t1`,
    kazanimCode: overrides.kazanimCode ?? `MAT.${grade}.1.1`,
    difficulty: overrides.difficulty ?? 'standart',
    stem: overrides.stem ?? `Örnek soru kökü ${id} için x kaçtır?`,
    svgDiagram: overrides.svgDiagram,
    options: overrides.options ?? [
      { key: 'A', text: '1' },
      { key: 'B', text: '2' },
      { key: 'C', text: '3' },
      { key: 'D', text: '4' },
      { key: 'E', text: '5' },
    ],
    correctKey: overrides.correctKey ?? 'B',
    solutionSteps: overrides.solutionSteps ?? ['Adım 1: Denklemi kur.', 'Adım 2: x = 2 bulunur.'],
    hint: overrides.hint ?? 'Sadeleştirme yap.',
    source: overrides.source ?? 'core',
  };
}

function makePool(): Question[] {
  const pool: Question[] = [];
  const tiers: DifficultyTier[] = ['kazanim', 'standart', 'yeni_nesil', 'derece'];
  const subjects: SubjectId[] = ['matematik', 'fizik', 'kimya', 'biyoloji', 'edebiyat', 'tarih'];

  let idx = 1;
  for (const grade of [9, 10, 11] as Grade[]) {
    for (const subjectId of subjects) {
      for (let t = 0; t < tiers.length; t++) {
        for (let rep = 0; rep < 2; rep++) {
          pool.push(
            makeQuestion(`q_${idx++}`, {
              grade,
              subjectId,
              unitId: `${subjectId}-u${(rep % 2) + 1}`,
              topicId: `${subjectId}-t${(rep % 2) + 1}`,
              kazanimCode: `${subjectId.toUpperCase()}.${grade}.${rep + 1}.${t + 1}`,
              difficulty: tiers[t],
              correctKey: (['A', 'B', 'C', 'D', 'E'] as const)[idx % 5],
            }),
          );
        }
      }
    }
  }
  return pool;
}

function makeFlashcards(): Flashcard[] {
  return [
    {
      id: 'fc-1',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'fizik',
      unitId: 'fiz-u1',
      topicId: 'fiz-t1',
      front: 'SI kuvvet birimi nedir?',
      back: 'Newton (N)',
      tags: ['birim', 'mekanik'],
    },
    {
      id: 'fc-2',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'fizik',
      unitId: 'fiz-u1',
      topicId: 'fiz-t1',
      front: 'Özkütle formülü nedir?',
      back: 'd = m / V',
      tags: ['madde'],
    },
    {
      id: 'fc-3',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'kimya',
      unitId: 'kim-u1',
      topicId: 'kim-t1',
      front: 'Avogadro sayısı yaklaşık kaçtır?',
      back: '6,02 × 10^23',
      tags: ['mol'],
    },
  ];
}

function makeOpenEnded(): OpenEndedQuestion {
  return {
    id: 'oe-1',
    grade: 10,
    curriculumVersion: 'maarif_2024',
    subjectId: 'fizik',
    unitId: 'fiz-u1',
    topicId: 'fiz-t1',
    kazanimCode: 'FIZ.10.1.2',
    prompt: 'Seri bağlı 4 Ω ve 8 Ω dirençlere 24 V gerilim uygulanıyor. Akımı bulunuz.',
    maxPoints: 10,
    rubric: [
      { step: 'Eşdeğer direnci R_eş = 4 + 8 = 12 Ω olarak hesaplar.', points: 4 },
      { step: 'Ohm yasasını V = I·R şeklinde yazar.', points: 3 },
      { step: 'Akımı I = 24 / 12 = 2 A olarak doğru birimle bulur.', points: 3 },
    ],
    modelAnswer: 'R_eş = 12 Ω, I = V / R_eş = 24 / 12 = 2 A.',
  };
}

beforeEach(async () => {
  resetMemoryFallback();
  await clearAllStores();
  clearMemoryLocalStorage();
  if (typeof localStorage !== 'undefined') {
    localStorage.clear();
  }
  resetUserPreferences();
});

describe('Storage Layer (IndexedDB fallback, localStorage & JSON Backup)', () => {
  it('supports CRUD and index queries via IndexedDB memory fallback in Node/jsdom', async () => {
    expect(isUsingMemoryFallback()).toBe(true);

    const card = createEmptyCard('fc-store-test');
    await putItem('flashcardStates', card);

    const fetched = await getItem('flashcardStates', 'fc-store-test');
    expect(fetched).toEqual(card);
    expect(await countItems('flashcardStates')).toBe(1);

    const byState = await queryByIndex('flashcardStates', 'state', 'new');
    expect(byState).toHaveLength(1);

    await deleteItem('flashcardStates', 'fc-store-test');
    expect(await getItem('flashcardStates', 'fc-store-test')).toBeUndefined();
    expect(await countItems('flashcardStates')).toBe(0);
  });

  it('persists and clamps UserPreferences in localStorage', () => {
    const initial = getUserPreferences();
    expect(initial.selectedGrade).toBe(9);

    const updated = updateUserPreferences({
      selectedGrade: 11,
      selectedTrack: 'sayisal',
      pomodoro: { workMinutes: 45, alarmVolume: 2.5 }, // alarmVolume clamped to 1
      accessibility: { fontScale: 5 }, // clamped to 2
    });

    expect(updated.selectedGrade).toBe(11);
    expect(updated.selectedTrack).toBe('sayisal');
    expect(updated.pomodoro.workMinutes).toBe(45);
    expect(updated.pomodoro.alarmVolume).toBe(1);
    expect(updated.accessibility.fontScale).toBe(2);

    const reloaded = getUserPreferences();
    expect(reloaded.selectedGrade).toBe(11);
    expect(reloaded.selectedTrack).toBe('sayisal');
  });

  it('exports, validates, and imports full JSON backups in replace and merge modes', async () => {
    updateUserPreferences({ selectedGrade: 10, selectedTrack: 'esit_agirlik' });
    await putItem('flashcardStates', createEmptyCard('fc-backup-1'));
    await putItem('flashcardStates', createEmptyCard('fc-backup-2'));

    const exported = await exportBackup();
    expect(exported.app).toBe('online-dershane');
    expect(exported.stats.totalRecords).toBe(2);
    expect(exported.preferences.selectedGrade).toBe(10);

    const jsonStr = serializeBackup(exported);
    const validCheck = validateBackup(jsonStr);
    expect(validCheck.valid).toBe(true);

    const invalidCheck = validateBackup('{"app":"wrong-app","schemaVersion":99}');
    expect(invalidCheck.valid).toBe(false);
    expect(invalidCheck.errors.length).toBeGreaterThan(0);

    // Clear and restore via replace
    await clearAllStores();
    resetUserPreferences();
    expect(await countItems('flashcardStates')).toBe(0);

    const replaced = await importBackup(jsonStr, 'replace');
    expect(replaced.success).toBe(true);
    expect(replaced.importedRecords).toBe(2);
    expect(await countItems('flashcardStates')).toBe(2);
    expect(getUserPreferences().selectedGrade).toBe(10);

    // Add a new local item and merge an export containing another item
    await putItem('flashcardStates', createEmptyCard('fc-local-only'));
    const merged = await importBackup(jsonStr, 'merge');
    expect(merged.success).toBe(true);
    expect(await countItems('flashcardStates')).toBe(3);
  });
});

describe('FSRS Spaced Repetition Math', () => {
  it('computes monotonically increasing intervals across ratings 1..4 and handles lapses', () => {
    const t0 = new Date('2026-01-01T10:00:00.000Z');
    const card = createEmptyCard('fsrs-1', t0);
    const previews = previewSchedule(card, t0);

    expect(previews[1].state).toBe('learning');
    expect(previews[3].state).toBe('review');
    expect(previews[4].state).toBe('review');
    expect(previews[4].scheduledDays).toBeGreaterThan(previews[3].scheduledDays);
    expect(previews[3].stability).toBeGreaterThan(previews[2].stability);
    expect(previews[2].stability).toBeGreaterThan(previews[1].stability);

    // Advance card by scheduled days and rate Good again
    const afterGood = previews[3];
    const t1 = new Date(t0.getTime() + afterGood.scheduledDays * 86_400_000);
    const rAtDue = getCardRetrievability(afterGood, t1);
    expect(rAtDue).toBeGreaterThan(0.75);
    expect(rAtDue).toBeLessThanOrEqual(1);

    const afterSecondGood = scheduleCard(afterGood, 3, t1);
    expect(afterSecondGood.scheduledDays).toBeGreaterThan(afterGood.scheduledDays);
    expect(afterSecondGood.reps).toBe(2);

    // Simulate a lapse (Again)
    const t2 = new Date(t1.getTime() + afterSecondGood.scheduledDays * 86_400_000);
    const lapsed = scheduleCard(afterSecondGood, 1, t2);
    expect(lapsed.state).toBe('relearning');
    expect(lapsed.lapses).toBe(1);
    expect(lapsed.stability).toBeLessThanOrEqual(afterSecondGood.stability);

    expect(computeRetrievability(0, 5)).toBe(1);
    expect(computeRetrievability(10, 5)).toBeLessThan(1);
    expect(nextInterval(10, 0.9)).toBeGreaterThanOrEqual(1);
  });
});

describe('Error Box Lifecycle & Flashcards Engine', () => {
  it('tracks mistake recording, exam mistake batching, FSRS review, resolution, reopening, and stats', async () => {
    const q1 = makeQuestion('err-q1', { subjectId: 'fizik', difficulty: 'yeni_nesil' });
    const q2 = makeQuestion('err-q2', { subjectId: 'matematik', difficulty: 'kazanim' });
    const now = new Date('2026-02-01T08:00:00.000Z');

    const entry = await recordMistake(q1, 'A', {
      reason: 'islem_hatasi',
      note: 'İşaret hatası yaptım',
      now,
    });
    expect(entry.status).toBe('active');
    expect(entry.reason).toBe('islem_hatasi');
    expect(entry.attempts).toBe(1);

    // Record exam mistakes (q1 wrong again, q2 blank)
    const batch = await recordExamMistakes(
      [q1, q2],
      {
        [q1.id]: {
          questionId: q1.id,
          selectedKey: 'C',
          isCorrect: false,
          isBlank: false,
          timeMs: 40_000,
          optionSwitches: [],
        },
        [q2.id]: {
          questionId: q2.id,
          selectedKey: null,
          isCorrect: false,
          isBlank: true,
          timeMs: 12_000,
          optionSwitches: [],
        },
      },
      now,
    );
    expect(batch).toHaveLength(2);

    const dueNow = await getDueErrorBoxEntries(undefined, new Date(now.getTime() + 15 * 60_000));
    expect(dueNow.length).toBe(2);

    await updateErrorEntryMeta(entry.id, { reason: 'dikkat' }, now);
    const reviewed = await reviewErrorEntry(entry.id, 4, { now: new Date(now.getTime() + 20 * 60_000) });
    expect(reviewed?.fsrs.reps).toBeGreaterThanOrEqual(2);

    const resolved = await resolveErrorEntry(entry.id, true, now);
    expect(resolved?.status).toBe('mastered');

    const reopened = await reopenErrorEntry(entry.id, now);
    expect(reopened?.status).toBe('active');

    const all = await getAllItems('errorBox');
    const stats = getErrorBoxStats(all, new Date(now.getTime() + 30 * 60_000));
    expect(stats.total).toBe(2);
    expect(stats.active).toBe(2);
    expect(stats.byReason.dikkat).toBe(1);
  });

  it('builds due flashcard queues, submits FSRS reviews, and computes retention stats', async () => {
    const cards = makeFlashcards();
    const t0 = new Date('2026-03-01T09:00:00.000Z');

    const initialQueue = await getFlashcardQueue(cards, { filter: { grade: 9 }, now: t0 });
    expect(initialQueue).toHaveLength(2);
    expect(initialQueue.every((item) => item.isNew)).toBe(true);

    const reviewedState = await submitFlashcardReview('fc-1', 4, t0);
    expect(reviewedState.state).toBe('review');
    expect(reviewedState.scheduledDays).toBeGreaterThan(1);

    const nextQueue = await getFlashcardQueue(cards, { filter: { grade: 9 }, now: t0 });
    expect(nextQueue).toHaveLength(1);
    expect(nextQueue[0].card.id).toBe('fc-2');

    const allStates = await getAllItems('flashcardStates');
    const retention = getFlashcardRetentionStats(cards, allStates, t0);
    expect(retention.totalCards).toBe(3);
    expect(retention.seenCards).toBe(1);
    expect(retention.newCards).toBe(2);
    expect(retention.averageRetrievabilityPercent).toBeGreaterThan(90);
  });
});

describe('Exam Generator (4-Tier, Sarmal Ratios & Net Calc)', () => {
  it('generates 4-tier filtered custom exams and Sarmal exams with 10th (70/30) and 11th (60/40) ratios', () => {
    const pool = makePool();

    // Custom exam with difficulty distribution
    const custom = generateCustomExam(pool, {
      title: 'Özel 4 Kademe Deneme',
      mode: 'custom',
      scoringMode: 'yks_net',
      grade: 9,
      questionCount: 16,
      durationMinutes: 25,
      difficultyDistribution: { kazanim: 25, standart: 25, yeni_nesil: 25, derece: 25 },
      seed: 42,
    });
    expect(custom.questions).toHaveLength(16);
    expect(custom.breakdown.byGrade[9]).toBe(16);
    expect(custom.breakdown.byDifficulty.kazanim).toBe(4);
    expect(custom.breakdown.byDifficulty.standart).toBe(4);
    expect(custom.breakdown.byDifficulty.yeni_nesil).toBe(4);
    expect(custom.breakdown.byDifficulty.derece).toBe(4);

    // Grade 10 Sarmal: 70% Grade 10 + 30% Grade 9
    const sarmal10 = generateSarmalExam(pool, {
      grade: 10,
      questionCount: 20,
      seed: 100,
    });
    expect(sarmal10.questions).toHaveLength(20);
    expect(sarmal10.breakdown.byGrade[10]).toBe(14);
    expect(sarmal10.breakdown.byGrade[9]).toBe(6);

    // Grade 11 Sarmal (Sayısal): 60% Grade 11 Sayısal + 40% TYT (9-10)
    const sarmal11 = generateSarmalExam(pool, {
      grade: 11,
      track: 'sayisal',
      questionCount: 20,
      seed: 200,
    });
    expect(sarmal11.questions).toHaveLength(20);
    expect(sarmal11.breakdown.byGrade[11]).toBe(12);
    const tytCount = (sarmal11.breakdown.byGrade[9] ?? 0) + (sarmal11.breakdown.byGrade[10] ?? 0);
    expect(tytCount).toBe(8);
    // All Grade 11 questions must belong to sayisal subjects
    const g11Questions = sarmal11.questions.filter((q) => q.grade === 11);
    for (const q of g11Questions) {
      expect(['matematik', 'fizik', 'kimya', 'biyoloji']).toContain(q.subjectId);
    }

    // Grade 9 cumulative Sarmal
    const sarmal9 = generateSarmalExam(pool, {
      grade: 9,
      questionCount: 12,
      seed: 300,
    });
    expect(sarmal9.questions).toHaveLength(12);
    expect(sarmal9.breakdown.byGrade[9]).toBe(12);
  });

  it('calculates Turkish YKS net (correct - wrong/4) and raw scores and persists ExamSession', async () => {
    const questions = [
      makeQuestion('s1', { correctKey: 'A' }),
      makeQuestion('s2', { correctKey: 'B' }),
      makeQuestion('s3', { correctKey: 'C' }),
      makeQuestion('s4', { correctKey: 'D' }),
      makeQuestion('s5', { correctKey: 'E' }),
      makeQuestion('s6', { correctKey: 'A' }),
    ];

    // 4 correct, 1 wrong, 1 blank -> YKS net = 4 - 0.25 = 3.75
    const answers = {
      s1: 'A' as const,
      s2: 'B' as const,
      s3: 'C' as const,
      s4: 'D' as const,
      s5: 'A' as const, // wrong
      s6: null, // blank
    };

    const yksScore = calculateExamScore(questions, answers, 'yks_net');
    expect(yksScore.correct).toBe(4);
    expect(yksScore.wrong).toBe(1);
    expect(yksScore.blank).toBe(1);
    expect(yksScore.net).toBe(3.75);
    expect(yksScore.accuracyPercent).toBe(80);

    const rawScore = calculateExamScore(questions, answers, 'raw');
    expect(rawScore.net).toBe(4);

    const generated = generateCustomExam(questions, {
      title: 'Kısa Test',
      mode: 'custom',
      scoringMode: 'yks_net',
      grade: 9,
      questionCount: 6,
      durationMinutes: 10,
      seed: 1,
    });
    const session = createExamSession(generated, 'sess-1');
    session.answers['s1'] = {
      questionId: 's1',
      selectedKey: 'A',
      isCorrect: true,
      isBlank: false,
      timeMs: 15_000,
      optionSwitches: [],
    };
    const completed = await gradeAndCompleteExamSession(session, generated.questions, true);
    expect(completed.status).toBe('completed');
    expect(completed.summary?.correct).toBe(1);
    expect(await getItem('examSessions', 'sess-1')).toBeDefined();
  });
});

describe('Telemetry, Kazanım Röntgeni & Adaptive Elo', () => {
  it('tracks per-question time, option switches, speed anomalies, and Kazanım Röntgeni', () => {
    const q1 = makeQuestion('t1', {
      correctKey: 'B',
      difficulty: 'kazanim',
      kazanimCode: 'MAT.9.1.1',
      topicId: 'topic-weak',
    });
    const q2 = makeQuestion('t2', {
      correctKey: 'C',
      difficulty: 'standart',
      kazanimCode: 'MAT.9.1.2',
      topicId: 'topic-strong',
    });

    expect(classifyOptionSwitch('B', 'A', 'B')).toBe('correct_to_wrong');
    expect(classifyOptionSwitch('A', 'B', 'B')).toBe('wrong_to_correct');
    expect(classifyOptionSwitch('A', 'D', 'B')).toBe('wrong_to_wrong');
    expect(isSpeedAnomaly('kazanim', 151_000)).toBe(true);
    expect(isSpeedAnomaly('kazanim', 120_000)).toBe(false);

    const tracker = new QuestionTimerTracker();
    tracker.enterQuestion('t1', 0);
    tracker.selectOption(q1, 'B', 10_000); // originally correct
    tracker.selectOption(q1, 'A', 160_000); // switched correct -> wrong + speed anomaly!
    tracker.enterQuestion('t2', 165_000);
    tracker.selectOption(q2, 'A', 175_000);
    tracker.selectOption(q2, 'C', 190_000); // wrong -> correct
    const answers = tracker.finalizeAll([q1, q2], 195_000);

    expect(answers.t1.timeMs).toBe(165_000);
    expect(answers.t1.optionSwitches[0].type).toBe('correct_to_wrong');
    expect(answers.t2.optionSwitches[0].type).toBe('wrong_to_correct');

    const tel1 = buildQuestionTelemetry(q1, answers.t1, 's1');
    const tel2 = buildQuestionTelemetry(q2, answers.t2, 's1');
    expect(tel1.speedAnomaly).toBe(true);
    expect(tel2.speedAnomaly).toBe(false);

    const xray = buildKazanimXRay([tel1, tel2]);
    expect(xray.totalAttempts).toBe(2);
    expect(xray.overallAccuracyPercent).toBe(50);
    expect(xray.speedAnomalyCount).toBe(1);
    expect(xray.switchSummary.correctToWrong).toBe(1);
    expect(xray.switchSummary.wrongToCorrect).toBe(1);
    expect(xray.weakestKazanimlar[0].kazanimCode).toBe('MAT.9.1.1');
    expect(xray.weakestKazanimlar[0].masteryBand).toBe('kritik');
  });

  it('updates Elo ratings upward on hard wins, downward on misses, and evaluates diagnostic placement', async () => {
    expect(expectedSuccessProbability(1200, 1200)).toBeCloseTo(0.5, 4);

    let rating = createInitialAdaptiveRating(10, 'matematik', 'polinomlar');
    const startRating = rating.rating;

    rating = updateAdaptiveRating(rating, 'derece', true, { timeMs: 30_000 });
    expect(rating.rating).toBeGreaterThan(startRating);

    const afterMiss = updateAdaptiveRating(rating, 'kazanim', false, { timeMs: 200_000 });
    expect(afterMiss.rating).toBeLessThan(rating.rating);

    const q1 = makeQuestion('ad-1', { grade: 10, subjectId: 'fizik', difficulty: 'derece', correctKey: 'A' });
    const q2 = makeQuestion('ad-2', { grade: 10, subjectId: 'kimya', difficulty: 'kazanim', correctKey: 'B' });

    const persisted = await recordAdaptiveOutcome(q1, true);
    expect(persisted.subjectRating.samples).toBe(1);

    const diag = evaluateDiagnosticPlacement([q1, q2], { 'ad-1': 'A', 'ad-2': 'E' });
    expect(diag.subjectRatings).toHaveLength(2);
    expect(diag.priorityTopicIds[0]).toBe(q2.topicId);
  });
});

describe('Open-Ended Rubric Scoring & PDF Booklet Generator', () => {
  it('calculates rubric self-grading, generates BYOK prompt when unconfigured, and parses mocked BYOK JSON', async () => {
    const oe = makeOpenEnded();
    const calc = calculateRubricSelfGrade(oe, [4, 3, 2], ['Tam', 'Tam', 'Birim eksik']);
    expect(calc.totalScore).toBe(9);
    expect(calc.maxPoints).toBe(10);
    expect(calc.percentage).toBe(90);

    // Clamps points exceeding step max
    const clamped = calculateRubricSelfGrade(oe, [99, -5, 3]);
    expect(clamped.rubricScores[0].awardedPoints).toBe(4);
    expect(clamped.rubricScores[1].awardedPoints).toBe(0);
    expect(clamped.totalScore).toBe(7);

    const prompt = buildOpenEndedGradingPrompt(oe, 'R = 12, I = 2 A');
    expect(prompt).toContain(oe.kazanimCode);
    expect(prompt).toContain('PUANLAMA ANAHTARI');

    const offlineFeedback = await evaluateOpenEndedWithByok(oe, 'R=12, I=2A', { provider: 'none' });
    expect(offlineFeedback.provider).toBe('none');
    expect(offlineFeedback.rawPrompt).toContain(oe.prompt);

    const mockFetch = (async () =>
      ({
        ok: true,
        status: 200,
        json: async () => ({
          choices: [
            {
              message: {
                content: JSON.stringify({
                  summary: 'Tüm adımlar doğru.',
                  strengths: ['Ohm yasası doğru'],
                  improvements: [],
                  suggestedTotal: 10,
                }),
              },
            },
          ],
        }),
      }) as unknown as Response) as typeof fetch;

    const aiFeedback = await evaluateOpenEndedWithByok(
      oe,
      'R = 12 Ω, I = 2 A',
      { provider: 'openai_compatible', apiKey: 'sk-test', model: 'gpt-4o-mini' },
      mockFetch,
    );
    expect(aiFeedback.suggestedTotal).toBe(10);
    expect(aiFeedback.strengths).toContain('Ohm yasası doğru');

    const sub = createOpenEndedSubmission(oe, 'R=12, I=2A', [4, 3, 3], { aiFeedback });
    await saveOpenEndedSubmission(sub);
    expect(await countItems('openEndedSubmissions')).toBe(1);
  });

  it('generates print-ready 2-column ÖSYM & Okul Yazılısı HTML with sanitized SVG, optical sheet, and rubric', () => {
    const q = makeQuestion('pdf-1', {
      svgDiagram: '<svg viewBox="0 0 100 100" onclick="alert(1)"><script>alert(1)</script><circle cx="50" cy="50" r="20"/></svg>',
    });
    const oe = makeOpenEnded();

    const html = generateBookletHtml({
      title: '10. Sınıf Fizik Sarmal Deneme',
      subtitle: 'Ücretsiz Açık Kaynak Kitapçık',
      grade: 10,
      examType: 'osym_deneme',
      columns: 2,
      includeOpticalSheet: true,
      includeAnswerKey: true,
      includeSolutions: true,
      includeRubric: true,
      questions: [q],
      openEndedQuestions: [oe],
    });

    expect(html).toContain('<!DOCTYPE html>');
    expect(html).toContain('column-count: 2');
    expect(html).toContain('Optik Cevap Formu');
    expect(html).toContain('Cevap Anahtarı');
    expect(html).toContain('Çözüm Adımları');
    expect(html).toContain('Açık Uçlu Puanlama Anahtarı');
    expect(html).toContain('<circle cx="50" cy="50" r="20"/>');
    expect(html).not.toContain('<script>');
    expect(html).not.toContain('onclick=');
  });
});

describe('Pomodoro State Machine, Skill Tree & Local Community Engines', () => {
  it('transitions work -> short_break -> long_break, supports pause/resume/reset, and resolves audio tracks', () => {
    const mixer = new PomodoroAudioMixer();
    mixer.setMuted(true); // avoid jsdom HTMLMediaElement.prototype.play stderr noise
    expect(mixer.resolveTrackSrc('bell-start')).toBe('/audio/bell-start.wav');
    expect(mixer.resolveTrackSrc('rain-loop')).toBe('/audio/rain-loop.wav');

    const engine = new PomodoroEngine({
      config: {
        workMinutes: 1,
        shortBreakMinutes: 1,
        longBreakMinutes: 2,
        cyclesBeforeLongBreak: 2,
        autoStartBreaks: true,
        autoStartWork: true,
      },
      mixer,
      persistSessions: false,
    });

    const snap0 = engine.startWork();
    expect(snap0.phase).toBe('work');
    expect(snap0.status).toBe('running');
    expect(snap0.remainingSeconds).toBe(60);

    engine.pause();
    expect(engine.getSnapshot().status).toBe('paused');
    expect(engine.tick(30)).toBeNull(); // paused, no tick

    engine.resume();
    expect(engine.tick(30)).toBeNull();
    expect(engine.getSnapshot().remainingSeconds).toBe(30);

    // Complete cycle 1 -> short_break
    const ev1 = engine.tick(30);
    expect(ev1?.completedPhase).toBe('work');
    expect(ev1?.nextPhase).toBe('short_break');
    expect(engine.getSnapshot().completedWorkCycles).toBe(1);

    // Complete short_break -> work
    const ev2 = engine.tick(60);
    expect(ev2?.completedPhase).toBe('short_break');
    expect(ev2?.nextPhase).toBe('work');

    // Complete cycle 2 -> long_break
    const ev3 = engine.tick(60);
    expect(ev3?.completedPhase).toBe('work');
    expect(ev3?.nextPhase).toBe('long_break');
    expect(engine.getSnapshot().completedWorkCycles).toBe(2);

    const stats = computePomodoroStats([ev1!.session, ev2!.session, ev3!.session]);
    expect(stats.completedWorkSessions).toBe(2);
    expect(stats.totalFocusMinutes).toBe(2);
    expect(stats.totalBreakMinutes).toBe(1);

    const resetSnap = engine.reset();
    expect(resetSnap.phase).toBe('idle');
    expect(resetSnap.status).toBe('idle');
  });

  it('builds prerequisite Skill Tree DAG with locked/unlocked/practicing/mastered states', async () => {
    const subject: SubjectCurriculum = {
      id: 'matematik',
      name: 'Matematik',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      track: 'ortak',
      description: 'Test',
      units: [
        {
          id: 'u1',
          title: 'Ünite 1',
          order: 1,
          topics: [
            { id: 't1', unitId: 'u1', title: 'Konu 1', kazanimlar: ['K1'], ozet: 'O1', konuAnlatimi: 'A1', anahtarKavramlar: [] },
            { id: 't2', unitId: 'u1', title: 'Konu 2', kazanimlar: ['K2'], ozet: 'O2', konuAnlatimi: 'A2', anahtarKavramlar: [] },
            { id: 't3', unitId: 'u1', title: 'Konu 3', kazanimlar: ['K3'], ozet: 'O3', konuAnlatimi: 'A3', anahtarKavramlar: [] },
          ],
        },
      ],
      questions: [],
      openEndedQuestions: [],
      flashcards: [],
    };

    const telemetry = [1, 2, 3].map((i) => ({
      id: `tel-${i}`,
      questionId: `q-${i}`,
      grade: 9 as Grade,
      subjectId: 'matematik' as SubjectId,
      unitId: 'u1',
      topicId: 't1',
      kazanimCode: 'K1',
      difficulty: 'standart' as DifficultyTier,
      timeMs: 30_000,
      optionSwitches: [],
      isCorrect: true,
      isBlank: false,
      recordedAt: new Date().toISOString(),
    }));

    const nodes = buildSubjectSkillTree(subject, {
      telemetry,
      errorBox: [],
      flashcardStates: [],
    });

    expect(nodes[0].mastery).toBe('mastered');
    expect(nodes[1].mastery).toBe('unlocked');
    expect(nodes[1].prerequisiteIds).toEqual([nodes[0].id]);
    expect(nodes[2].mastery).toBe('locked');

    const recommended = getNextRecommendedSkillNode(nodes);
    expect(recommended?.topicId).toBe('t2');

    const synced = await syncSubjectSkillTree(subject);
    expect(synced).toHaveLength(3);
  });

  it('supports Community Question Studio, Weekly Exam + Percentile, 1v1 Duel Codes + Ghost Bot, and Local Q&A Board', async () => {
    const pool = makePool();

    // 1. Community Question Studio
    const badValidation = validateCommunityQuestion({ stem: 'Kısa $x', grade: 9 });
    expect(badValidation.valid).toBe(false);

    const validQ = makeQuestion('comm-1', { stem: 'Eğer $2x + 4 = 10$ ise $x$ değeri kaçtır?' });
    expect(validateCommunityQuestion(validQ).valid).toBe(true);

    const draft = await createCommunityQuestionDraft(validQ, 'ali_ogrenci');
    expect(draft.status).toBe('validated');
    const upvoted = await upvoteCommunityDraft(draft.id);
    expect(upvoted?.upvotes).toBe(1);
    const pr = exportDraftAsGitHubPR(upvoted!);
    expect(pr.suggestedPath).toBe('src/data/curriculum/grade9/matematik.ts');
    expect(pr.markdown).toContain('Yeni Topluluk Sorusu');

    // 2. Weekly Simultaneous Exam
    const fixedDate = new Date('2026-04-08T12:00:00.000Z');
    const w1 = generateWeeklyExam(pool, 10, { questionCount: 10, date: fixedDate });
    const w2 = generateWeeklyExam(pool, 10, { questionCount: 10, date: fixedDate });
    expect(w1.weekInfo.key).toBe(getIsoWeekInfo(fixedDate).key);
    expect(w1.exam.questions.map((q) => q.id)).toEqual(w2.exam.questions.map((q) => q.id));

    const pct = estimateWeeklyPercentile(8.5, 10, w1.weekInfo);
    expect(pct.percentile).toBeGreaterThan(50);
    expect(pct.estimatedRank).toBeGreaterThanOrEqual(1);

    const weeklyCode = encodeWeeklyResultCode({
      weekKey: w1.weekInfo.key,
      grade: 10,
      playerName: 'Ayşe',
      net: 8.5,
      correct: 9,
      wrong: 2,
      blank: 0,
      totalTimeMs: 300_000,
    });
    const decodedWeekly = decodeWeeklyResultCode(weeklyCode);
    expect(decodedWeekly?.playerName).toBe('Ayşe');
    const cmp = compareWeeklyResults(decodedWeekly!, {
      ...decodedWeekly!,
      playerName: 'Mehmet',
      net: 7.0,
    });
    expect(cmp.winner).toBe('mine');

    // 3. 1v1 Speed Duel & Ghost Bot
    const shareCode = generateDuelChallengeCode({
      seed: 777,
      grade: 11,
      questionCount: 10,
      creatorName: 'Deniz',
    });
    const decodedDuel = decodeDuelChallengeCode(shareCode);
    expect(decodedDuel?.seed).toBe(777);
    expect(decodedDuel?.grade).toBe(11);

    const { match, questions: duelQuestions } = await createLocalDuelMatch(pool, {
      grade: 11,
      shareCode,
      playerName: 'Ece',
      ghostBot: { name: 'Bot-80', targetAccuracy: 0.5, avgTimePerQuestionMs: 20_000 },
    });
    expect(duelQuestions).toHaveLength(10);
    expect(match.opponent.isBot).toBe(true);

    const botCheck = simulateGhostBot(duelQuestions, {
      targetAccuracy: 1,
      avgTimePerQuestionMs: 10_000,
      seed: 777,
    });
    expect(botCheck.score).toBe(10);

    const perfectAnswers = Object.fromEntries(duelQuestions.map((q) => [q.id, q.correctKey]));
    const finishedDuel = await completeLocalDuelMatch(match.id, perfectAnswers, 50_000, duelQuestions);
    expect(finishedDuel?.status).toBe('completed');
    expect(finishedDuel?.winner).toBe('player');

    // 4. Local Q&A Board
    const qa = await createQAItem({
      grade: 11,
      subjectId: 'matematik',
      title: 'Birim çemberde tanjant ekseni nasıl bulunur?',
      body: 'x = 1 doğrusu üzerindeki kesişim noktasını anlamadım.',
      authorHandle: 'can_11',
      tags: ['Trigonometri', 'Birim-Çember'],
    });
    await voteQAItem(qa.id, 1);
    const withAnswer = await addQAAnswer(qa.id, 'Orijinden açının bitim kolunu x=1 doğrusuna uzatın.', 'zeynep');
    expect(withAnswer?.answers).toHaveLength(1);
    const solved = await acceptQAAnswer(qa.id, withAnswer!.answers[0].id);
    expect(solved?.solved).toBe(true);

    const found = searchQAItems([solved!], 'tanjant', { grade: 11, solved: true });
    expect(found).toHaveLength(1);

    const packJson = exportQAPack([solved!]);
    await clearAllStores();
    const imported = await importQAPack(packJson);
    expect(imported.imported).toBe(1);
    expect(imported.errors).toHaveLength(0);
  });
});

describe('BYOK OpenRouter (:free) & Structured Study Analyzers', () => {
  it('filters strictly :free / 0-cost OpenRouter models, caches locally, and picks 429 fallback', async () => {
    expect(isFreeOpenRouterModel({ id: 'openrouter/free' })).toBe(true);
    expect(isFreeOpenRouterModel({ id: 'meta-llama/llama-3.3-70b:free' })).toBe(true);
    expect(
      isFreeOpenRouterModel({
        id: 'vendor/zero-priced',
        pricing: { prompt: '0', completion: '0' },
      }),
    ).toBe(true);
    expect(
      isFreeOpenRouterModel({
        id: 'openai/gpt-4o',
        pricing: { prompt: '0.000005', completion: '0.000015' },
      }),
    ).toBe(false);

    const mockFetch = (async () =>
      new Response(
        JSON.stringify({
          data: [
            { id: 'openai/gpt-4o', name: 'Paid GPT-4o', pricing: { prompt: '0.000005', completion: '0.000015' } },
            { id: 'qwen/qwen-2.5-72b:free', name: 'Qwen 2.5 72B (free)', context_length: 32768 },
            { id: 'meta-llama/llama-3.3-70b:free', name: 'Llama 3.3 70B (free)', context_length: 131072 },
          ],
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      )) as unknown as typeof fetch;

    const models = await fetchOpenRouterFreeModels(mockFetch);
    expect(models.map((m) => m.id)).toEqual([
      'openrouter/free',
      'meta-llama/llama-3.3-70b:free',
      'qwen/qwen-2.5-72b:free',
    ]);
    expect(getCachedOpenRouterFreeModels()).toHaveLength(3);
    expect(pickNextFreeFallbackModel('openrouter/free', models)).toBe('meta-llama/llama-3.3-70b:free');
    expect(pickNextFreeFallbackModel('meta-llama/llama-3.3-70b:free', models)).toBe('openrouter/free');

    // Double /chat/completions normalization
    expect(normalizeOpenAiCompletionsUrl('https://api.openai.com/v1')).toBe(
      'https://api.openai.com/v1/chat/completions',
    );
    expect(normalizeOpenAiCompletionsUrl('https://api.openai.com/v1/chat/completions')).toBe(
      'https://api.openai.com/v1/chat/completions',
    );
  });

  it('runs OpenRouter mistake & anonymous telemetry analysis and surfaces 429 ByokRateLimitError', async () => {
    const q = makeQuestion('byok-q1');

    // Offline provider === 'none' returns copyable prompt with zero network calls
    const offlineMistake = await analyzeQuestionMistakeWithByok(
      { question: q, selectedOption: 'A', mistakeReason: 'dikkat' },
      { provider: 'none' },
    );
    expect(offlineMistake.provider).toBe('none');
    expect(offlineMistake.rawPrompt).toContain(q.stem);

    // Live OpenRouter completion returns structured JSON
    let capturedHeaders: Record<string, string> = {};
    const okFetch = (async (_url: RequestInfo | URL, init?: RequestInit) => {
      capturedHeaders = (init?.headers ?? {}) as Record<string, string>;
      return new Response(
        JSON.stringify({
          choices: [
            {
              message: {
                content: JSON.stringify({
                  whyWrong: 'A şıkkı katsayı işaretini ters alıyor.',
                  misconception: 'Kök dışına mutlak değerle çıkarma kuralı atlandı.',
                  studyTip: 'Çift dereceli köklerde x işaretini önce kontrol et.',
                }),
              },
            },
          ],
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      );
    }) as unknown as typeof fetch;

    const liveMistake = await analyzeQuestionMistakeWithByok(
      { question: q, selectedOption: 'A' },
      { provider: 'openrouter', apiKey: 'or-test-key', model: 'openrouter/free' },
      okFetch,
    );
    expect(liveMistake.provider).toBe('openrouter');
    expect(liveMistake.whyWrong).toContain('katsayı');
    expect(liveMistake.studyTip).toContain('işaretini');
    expect(capturedHeaders['HTTP-Referer']).toBe('https://dershane.bozkiredu.org');
    expect(capturedHeaders['X-Title']).toBe('BozkirEdu Dershane');

    // Anonymous telemetry coach summary
    const coachFetch = (async () =>
      new Response(
        JSON.stringify({
          choices: [
            {
              message: {
                content: JSON.stringify({
                  headline: 'Fonksiyonlarda hız iyi, trigonometride tekrar gerek.',
                  focusAreas: ['Birim çember', 'Şık değiştirme kontrolü'],
                  threeDayPlan: ['1. Gün: 15 soru', '2. Gün: Hata kutusu', '3. Gün: Sarmal deneme'],
                }),
              },
            },
          ],
        }),
        { status: 200 },
      )) as unknown as typeof fetch;

    const coach = await analyzeStudyTelemetryWithByok(
      {
        grade: 11,
        totalSolved: 40,
        accuracyPercent: 68,
        avgTimeSec: 52,
        switchRatePercent: 20,
        wrongAfterSwitchCount: 4,
        weakKazanimlar: [
          { code: 'MAT.11.1.1', subjectLabel: 'Matematik', accuracyPercent: 40, attempts: 10 },
        ],
      },
      { provider: 'openrouter', apiKey: 'or-test-key' },
      coachFetch,
    );
    expect(coach.focusAreas).toHaveLength(2);
    expect(coach.threeDayPlan).toHaveLength(3);

    // 429 rate-limit raises ByokRateLimitError
    const rateLimitFetch = (async () => new Response('rate limited', { status: 429 })) as unknown as typeof fetch;
    await expect(
      analyzeQuestionMistakeWithByok(
        { question: q, selectedOption: 'A' },
        { provider: 'openrouter', apiKey: 'or-test-key', model: 'qwen/qwen-2.5-72b:free' },
        rateLimitFetch,
      ),
    ).rejects.toBeInstanceOf(ByokRateLimitError);
  });

  it('enforces security hardening: SVG allowlist XSS stripping, HTTPS BYOK endpoints, and backup API key redaction', async () => {
    // 1. SVG XSS payloads rejected or stripped cleanly
    expect(sanitizeSvgMarkup('<img src=x onerror=alert(1)>')).toBe('');
    const maliciousSvg =
      '<svg xmlns="http://www.w3.org/2000/svg" onload="alert(1)"><script>alert(1)</script><foreignObject><body><iframe src="javascript:alert(1)"></iframe></body></foreignObject><circle cx="10" cy="10" r="5" onclick="evil()" fill="red" /><use href="data:image/svg+xml,evil" /></svg>';
    const cleaned = sanitizeSvgMarkup(maliciousSvg);
    expect(cleaned).toContain('<circle');
    expect(cleaned).not.toMatch(/script|foreignObject|iframe|onload|onclick|<use|javascript:|data:/i);

    // 2. BYOK endpoint validation blocks http:// remote & javascript: schemes
    expect(validateByokEndpointUrl('https://openrouter.ai/api/v1/chat/completions', 'openrouter')).toContain('https://');
    expect(validateByokEndpointUrl('http://localhost:11434/api/chat', 'ollama')).toContain('http://localhost:11434');
    expect(() => validateByokEndpointUrl('http://evil.example.com/v1', 'openrouter')).toThrow();
    expect(() => validateByokEndpointUrl('javascript:alert(1)', 'openai_compatible')).toThrow();

    // 3. Exported backup redacts private BYOK API key
    updateUserPreferences({
      byokAi: { provider: 'openrouter', apiKey: 'sk-or-super-secret', model: 'openrouter/free' },
    });
    const backup = await exportBackup();
    expect(backup.preferences.byokAi.provider).toBe('openrouter');
    expect(backup.preferences.byokAi.apiKey).toBe('');
  });
});
