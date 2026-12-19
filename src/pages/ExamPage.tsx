import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  IconArchive,
  IconArrowLeft,
  IconArrowRight,
  IconBarChart,
  IconCheck,
  IconClipboardCheck,
  IconClock,
  IconFileText,
  IconFlag,
  IconInfo,
  IconPlay,
  IconPrinter,
  IconX,
  Modal,
  SvgStage,
  Tabs,
  type BadgeTone,
  type TabItem,
} from '../components/ui';
import { getAudioTrackById } from '../data/audioCatalog';
import { loadGradeCurriculum } from '../data/curriculum/loader';
import {
  compareWeeklyResults,
  decodeWeeklyResultCode,
  encodeWeeklyResultCode,
  estimateWeeklyPercentile,
  generateWeeklyExam,
  getIsoWeekInfo,
  type IsoWeekInfo,
  type WeeklyPercentileResult,
  type WeeklyResultSharePayload,
} from '../engines/communityLocal';
import {
  generateCustomExam,
  generateSarmalExam,
  type GeneratedExam,
} from '../engines/examGenerator';
import { generateParametricSet } from '../engines/parametric';
import { openBookletPrintDialog } from '../engines/pdfGenerator';
import { useExamSession, useStorage } from '../hooks';
import {
  buildQuizSchema,
  GRADE_SUBJECT_IDS,
  SUBJECT_LABELS,
  usePageSeo,
} from '../seo';
import { getAllItems } from '../storage/indexedDb';
import type {
  DifficultyDistribution,
  DifficultyTier,
  ExamSession,
  Grade,
  OptionKey,
  Question,
  ScoringMode,
  SubjectId,
  Track,
} from '../types';

const OPTION_KEYS: readonly OptionKey[] = ['A', 'B', 'C', 'D', 'E'] as const;

const DIFFICULTY_LABELS: Record<DifficultyTier, string> = {
  kazanim: 'Kazanım',
  standart: 'Standart',
  yeni_nesil: 'Yeni Nesil',
  derece: 'Derece',
};

const DIFFICULTY_TONES: Record<DifficultyTier, BadgeTone> = {
  kazanim: 'success',
  standart: 'accent',
  yeni_nesil: 'warn',
  derece: 'danger',
};

const TRACK_LABELS: Record<Track, string> = {
  ortak: 'Tüm Ortak Dersler',
  sayisal: 'Sayısal (Mat · Fiz · Kim · Biy)',
  esit_agirlik: 'Eşit Ağırlık (Mat · Edb · Tar · Coğ)',
  sozel: 'Sözel (Edb · Tar · Coğ · Fel · Din)',
};

const MODE_LABELS: Record<ExamSession['config']['mode'], string> = {
  sarmal: 'Sarmal Deneme',
  custom: 'Özel Deneme',
  weekly: 'Haftalık Eşzamanlı',
  yazili: 'Yazılı',
  duel: 'Düello',
  diagnostic: 'Seviye Tespit',
};

function formatCountdown(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(clamped / 3600);
  const mins = Math.floor((clamped % 3600) / 60);
  const secs = clamped % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function formatDateTR(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('tr-TR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

function playExamChime(muted: boolean): void {
  if (muted || typeof Audio === 'undefined') return;
  const track = getAudioTrackById('bell-end');
  if (!track) return;
  try {
    const audio = new Audio(track.src);
    audio.volume = track.defaultVolume;
    void audio.play().catch(() => {});
  } catch {
    // ignore
  }
}

async function buildPoolForGrades(
  grades: Grade[],
  includeParametric: boolean,
  seed: number,
): Promise<Question[]> {
  const uniqueGrades = Array.from(new Set(grades));
  const [gradeCurricula, userDrafts] = await Promise.all([
    Promise.all(uniqueGrades.map((g) => loadGradeCurriculum(g))),
    getAllItems('userQuestions'),
  ]);

  const pool: Question[] = [];
  for (const subjects of gradeCurricula) {
    for (const subj of subjects) {
      for (const q of subj.questions) {
        pool.push(q);
      }
    }
  }

  for (const draft of userDrafts) {
    if (uniqueGrades.includes(draft.question.grade)) {
      pool.push(draft.question);
    }
  }

  if (includeParametric) {
    for (const g of uniqueGrades) {
      pool.push(
        ...generateParametricSet({
          grade: g,
          seed: seed + g * 131,
        }),
      );
    }
  }

  return pool;
}

export function ExamPage() {
  const quizSchema = useMemo(
    () =>
      buildQuizSchema({
        title: 'Sarmal ve Özel Deneme Sınavı',
        description:
          '9, 10 ve 11. sınıf Anadolu ve Fen Lisesi sarmal ve özel deneme sınavı oluşturucu.',
        canonicalPath: '/deneme',
      }),
    [],
  );
  const meta = usePageSeo('/deneme', undefined, quizSchema);

  const { preferences, recordDailyActivity } = useStorage();
  const examRunner = useExamSession({
    recordMistakesToErrorBox: true,
    recordTelemetry: true,
    updateAdaptiveRatings: true,
  });

  const [activeTab, setActiveTab] = useState<string>('sarmal');
  const [pastSessions, setPastSessions] = useState<ExamSession[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // Sarmal config
  const [sarmalGrade, setSarmalGrade] = useState<Grade>(
    preferences.selectedGrade,
  );
  const [sarmalTrack, setSarmalTrack] = useState<Track>(
    preferences.selectedTrack,
  );
  const [sarmalCount, setSarmalCount] = useState<number>(
    preferences.examDefaults.questionCount || 20,
  );
  const [sarmalScoring, setSarmalScoring] = useState<ScoringMode>(
    preferences.examDefaults.scoringMode,
  );
  const [sarmalParametric, setSarmalParametric] = useState<boolean>(true);

  // Custom config
  const [customGrade, setCustomGrade] = useState<Grade>(
    preferences.selectedGrade,
  );
  const [customSubjects, setCustomSubjects] = useState<SubjectId[]>([
    'matematik',
    'fizik',
    'kimya',
    'biyoloji',
  ]);
  const [customCount, setCustomCount] = useState<number>(20);
  const [customDuration, setCustomDuration] = useState<number>(30);
  const [customScoring, setCustomScoring] = useState<ScoringMode>(
    preferences.examDefaults.scoringMode,
  );
  const [customParametric, setCustomParametric] = useState<boolean>(true);
  const [customWeights, setCustomWeights] = useState<
    Record<DifficultyTier, number>
  >({
    kazanim: 25,
    standart: 35,
    yeni_nesil: 25,
    derece: 15,
  });

  // Weekly config
  const weekInfo: IsoWeekInfo = useMemo(() => getIsoWeekInfo(), []);
  const [weeklyGrade, setWeeklyGrade] = useState<Grade>(
    preferences.selectedGrade,
  );
  const [weeklyTrack, setWeeklyTrack] = useState<Track>(
    preferences.selectedTrack,
  );
  const [weeklyCount, setWeeklyCount] = useState<number>(20);

  // Live runner / review state
  const [viewMode, setViewMode] = useState<'builder' | 'running' | 'report'>(
    'builder',
  );
  const [activeGenerated, setActiveGenerated] = useState<GeneratedExam | null>(
    null,
  );
  const [remainingSeconds, setRemainingSeconds] = useState<number>(0);
  const [finishModalOpen, setFinishModalOpen] = useState(false);
  const [activeWeekInfo, setActiveWeekInfo] = useState<IsoWeekInfo | null>(
    null,
  );
  const [peerWeeklyCode, setPeerWeeklyCode] = useState('');
  const [peerComparison, setPeerComparison] = useState<{
    peer: WeeklyResultSharePayload;
    result: ReturnType<typeof compareWeeklyResults>;
  } | null>(null);
  const [peerError, setPeerError] = useState<string | null>(null);
  const [codeCopied, setCodeCopied] = useState(false);

  const autoFinishedRef = useRef(false);

  const loadPastSessions = useCallback(async () => {
    try {
      const items = await getAllItems('examSessions');
      items.sort(
        (a, b) =>
          Date.parse(b.completedAt ?? b.startedAt) -
          Date.parse(a.completedAt ?? a.startedAt),
      );
      setPastSessions(items);
    } catch {
      setPastSessions([]);
    }
  }, []);

  useEffect(() => {
    void loadPastSessions();
  }, [loadPastSessions]);

  useEffect(() => {
    const valid = GRADE_SUBJECT_IDS[customGrade];
    setCustomSubjects((prev) => {
      const filtered = prev.filter((id) => valid.includes(id));
      return filtered.length > 0 ? filtered : valid.slice(0, 4);
    });
  }, [customGrade]);

  const handleCompleteExam = useCallback(async () => {
    setFinishModalOpen(false);
    const completed = await examRunner.finishExam();
    if (completed) {
      playExamChime(preferences.audioMuted);
      recordDailyActivity(Math.max(1, examRunner.questions.length));
      await loadPastSessions();
      setViewMode('report');
    }
  }, [
    examRunner,
    preferences.audioMuted,
    recordDailyActivity,
    loadPastSessions,
  ]);

  useEffect(() => {
    if (viewMode !== 'running' || examRunner.isCompleted) return;
    const id = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          if (!autoFinishedRef.current) {
            autoFinishedRef.current = true;
            void handleCompleteExam();
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [viewMode, examRunner.isCompleted, handleCompleteExam]);

  const launchGeneratedExam = useCallback(
    (generated: GeneratedExam, weekly?: IsoWeekInfo) => {
      if (generated.questions.length === 0) {
        setStatusMessage(
          'Seçili kriterlerle yeterli soru bulunamadı. Ders veya sınıf seçimini genişletip tekrar deneyin.',
        );
        return;
      }
      setStatusMessage(null);
      setActiveGenerated(generated);
      setActiveWeekInfo(weekly ?? null);
      setPeerComparison(null);
      setPeerWeeklyCode('');
      setPeerError(null);
      setCodeCopied(false);
      autoFinishedRef.current = false;
      examRunner.startExam(generated);
      setRemainingSeconds(generated.config.durationMinutes * 60);
      setViewMode('running');
    },
    [examRunner],
  );

  const handlePrintBooklet = useCallback((generated: GeneratedExam) => {
    const res = openBookletPrintDialog({
      title: generated.config.title,
      subtitle: `${generated.questions.length} Soru · ${generated.config.durationMinutes} Dakika · ${
        generated.config.scoringMode === 'yks_net'
          ? 'YKS 4 Yanlış 1 Doğruyu Götürür'
          : 'Okul Ham Puan'
      }`,
      grade: generated.config.grade,
      examType: 'osym_deneme',
      columns: 2,
      includeOpticalSheet: true,
      includeAnswerKey: true,
      includeSolutions: true,
      headerNotes:
        'BozkırEdu Dershane — Ücretsiz Anadolu ve Fen Lisesi Çalışma Denemesi Kitapçığı',
      questions: generated.questions,
    });
    if (!res.opened) {
      setStatusMessage(
        'Yazdırma penceresi tarayıcı tarafından engellendi. Açılır pencere (pop-up) izni verip tekrar deneyin.',
      );
    }
  }, []);

  const buildSarmal = useCallback(
    async (action: 'start' | 'print') => {
      setIsGenerating(true);
      setStatusMessage(null);
      try {
        const gradesNeeded: Grade[] =
          sarmalGrade === 9
            ? [9]
            : sarmalGrade === 10
              ? [9, 10]
              : [9, 10, 11];
        const seed = Date.now() & 0x7fffffff;
        const pool = await buildPoolForGrades(
          gradesNeeded,
          sarmalParametric,
          seed,
        );
        const generated = generateSarmalExam(pool, {
          grade: sarmalGrade,
          track: sarmalGrade === 11 ? sarmalTrack : 'ortak',
          questionCount: sarmalCount,
          scoringMode: sarmalScoring,
          seed,
        });
        if (action === 'print') {
          handlePrintBooklet(generated);
        } else {
          launchGeneratedExam(generated);
        }
      } finally {
        setIsGenerating(false);
      }
    },
    [
      sarmalGrade,
      sarmalTrack,
      sarmalCount,
      sarmalScoring,
      sarmalParametric,
      handlePrintBooklet,
      launchGeneratedExam,
    ],
  );

  const buildCustom = useCallback(
    async (action: 'start' | 'print') => {
      setIsGenerating(true);
      setStatusMessage(null);
      try {
        const seed = Date.now() & 0x7fffffff;
        const pool = await buildPoolForGrades(
          [customGrade],
          customParametric,
          seed,
        );
        const distribution: DifficultyDistribution = { ...customWeights };
        const generated = generateCustomExam(pool, {
          title: `${customGrade}. Sınıf Özel Deneme (${customCount} Soru)`,
          mode: 'custom',
          scoringMode: customScoring,
          grade: customGrade,
          subjectIds: customSubjects.length > 0 ? customSubjects : undefined,
          difficultyDistribution: distribution,
          questionCount: customCount,
          durationMinutes: customDuration,
          includeParametric: customParametric,
          seed,
        });
        if (action === 'print') {
          handlePrintBooklet(generated);
        } else {
          launchGeneratedExam(generated);
        }
      } finally {
        setIsGenerating(false);
      }
    },
    [
      customGrade,
      customParametric,
      customWeights,
      customCount,
      customScoring,
      customSubjects,
      customDuration,
      handlePrintBooklet,
      launchGeneratedExam,
    ],
  );

  const buildWeekly = useCallback(
    async (action: 'start' | 'print') => {
      setIsGenerating(true);
      setStatusMessage(null);
      try {
        const gradesNeeded: Grade[] =
          weeklyGrade === 9
            ? [9]
            : weeklyGrade === 10
              ? [9, 10]
              : [9, 10, 11];
        const pool = await buildPoolForGrades(
          gradesNeeded,
          true,
          weekInfo.seed,
        );
        const bundle = generateWeeklyExam(pool, weeklyGrade, {
          track: weeklyGrade === 11 ? weeklyTrack : 'ortak',
          questionCount: weeklyCount,
        });
        if (action === 'print') {
          handlePrintBooklet(bundle.exam);
        } else {
          launchGeneratedExam(bundle.exam, bundle.weekInfo);
        }
      } finally {
        setIsGenerating(false);
      }
    },
    [
      weeklyGrade,
      weeklyTrack,
      weeklyCount,
      weekInfo.seed,
      handlePrintBooklet,
      launchGeneratedExam,
    ],
  );

  const weeklyReport = useMemo<{
    percentile: WeeklyPercentileResult;
    payload: WeeklyResultSharePayload;
    shareCode: string;
  } | null>(() => {
    if (
      viewMode !== 'report' ||
      !activeWeekInfo ||
      !examRunner.summary ||
      !examRunner.session
    ) {
      return null;
    }
    const totalTimeMs = Object.values(examRunner.answers).reduce(
      (acc, ans) => acc + (ans.timeMs || 0),
      0,
    );
    const payload: WeeklyResultSharePayload = {
      weekKey: activeWeekInfo.key,
      grade: examRunner.session.config.grade,
      playerName: preferences.profile.firstName || 'Öğrenci',
      net: examRunner.summary.net,
      correct: examRunner.summary.correct,
      wrong: examRunner.summary.wrong,
      blank: examRunner.summary.blank,
      totalTimeMs,
    };
    return {
      percentile: estimateWeeklyPercentile(
        examRunner.summary.net,
        examRunner.summary.totalQuestions,
        activeWeekInfo,
      ),
      payload,
      shareCode: encodeWeeklyResultCode(payload),
    };
  }, [
    viewMode,
    activeWeekInfo,
    examRunner.summary,
    examRunner.session,
    examRunner.answers,
    preferences.profile.firstName,
  ]);

  const handleComparePeerCode = () => {
    setPeerError(null);
    if (!weeklyReport) return;
    const decoded = decodeWeeklyResultCode(peerWeeklyCode.trim());
    if (!decoded) {
      setPeerError(
        'Geçersiz sonuç kodu. Kod "WEEKLY-v1-" ile başlamalıdır.',
      );
      setPeerComparison(null);
      return;
    }
    setPeerComparison({
      peer: decoded,
      result: compareWeeklyResults(weeklyReport.payload, decoded),
    });
  };

  const handleCopyWeeklyCode = async () => {
    if (!weeklyReport) return;
    try {
      await navigator.clipboard.writeText(weeklyReport.shareCode);
      setCodeCopied(true);
      window.setTimeout(() => setCodeCopied(false), 2400);
    } catch {
      setCodeCopied(false);
    }
  };

  const toggleCustomSubject = (subjectId: SubjectId) => {
    setCustomSubjects((prev) =>
      prev.includes(subjectId)
        ? prev.filter((id) => id !== subjectId)
        : [...prev, subjectId],
    );
  };

  const liveCounts = useMemo(() => {
    let answered = 0;
    let flagged = 0;
    for (const q of examRunner.questions) {
      const ans = examRunner.answers[q.id];
      if (ans?.selectedKey) answered += 1;
      if (ans?.flagged) flagged += 1;
    }
    return {
      answered,
      flagged,
      blank: Math.max(0, examRunner.questions.length - answered),
    };
  }, [examRunner.questions, examRunner.answers]);

  // ---------------------- LIVE EXAM RUNNER VIEW ----------------------
  if (
    viewMode === 'running' &&
    examRunner.session &&
    examRunner.currentQuestion
  ) {
    const q = examRunner.currentQuestion;
    const currentAns = examRunner.answers[q.id];
    const isLowTime = remainingSeconds <= 300;

    return (
      <article className="stack-lg ds-panel-enter">
        <header className="ds-panel">
          <div className="cluster-between">
            <div className="stack-xs min-w-0">
              <div className="cluster-sm">
                <Badge tone="accent">
                  {MODE_LABELS[examRunner.session.config.mode]}
                </Badge>
                <Badge tone="neutral">
                  {examRunner.session.config.scoringMode === 'yks_net'
                    ? 'YKS 4Y 1D Net'
                    : 'Ham Puan'}
                </Badge>
              </div>
              <h1 style={{ fontSize: 'var(--text-xl)' }}>
                {examRunner.session.config.title}
              </h1>
            </div>

            <div className="cluster-sm">
              <Badge
                tone={isLowTime ? 'danger' : 'accent'}
                size="md"
                icon={<IconClock size={14} />}
                className="tabular-nums"
                aria-label={`Kalan süre ${formatCountdown(remainingSeconds)}`}
              >
                {formatCountdown(remainingSeconds)}
              </Badge>
              {activeGenerated ? (
                <Button
                  size="sm"
                  variant="secondary"
                  leftIcon={<IconPrinter size={15} />}
                  onClick={() => handlePrintBooklet(activeGenerated)}
                >
                  PDF Kitapçık
                </Button>
              ) : null}
              <Button
                size="sm"
                variant="primary"
                leftIcon={<IconClipboardCheck size={15} />}
                onClick={() => setFinishModalOpen(true)}
              >
                Sınavı Bitir
              </Button>
            </div>
          </div>
        </header>

        <div className="split-layout">
          {/* Active Question Panel */}
          <Card
            as="section"
            variant="elevated"
            padding="lg"
            header={
              <div className="cluster-between" style={{ width: '100%' }}>
                <div className="cluster-sm">
                  <Badge tone="neutral" className="tabular-nums">
                    Soru {examRunner.currentIndex + 1} /{' '}
                    {examRunner.questions.length}
                  </Badge>
                  <Badge tone={DIFFICULTY_TONES[q.difficulty]}>
                    {DIFFICULTY_LABELS[q.difficulty]}
                  </Badge>
                  <span className="ds-course-code">{q.kazanimCode}</span>
                  <Badge tone="neutral">{SUBJECT_LABELS[q.subjectId]}</Badge>
                </div>
                <Button
                  size="sm"
                  variant={currentAns?.flagged ? 'soft' : 'ghost'}
                  leftIcon={<IconFlag size={15} />}
                  aria-pressed={Boolean(currentAns?.flagged)}
                  onClick={examRunner.toggleFlag}
                >
                  {currentAns?.flagged ? 'İşaretli' : 'Gözden Geçir'}
                </Button>
              </div>
            }
            footer={
              <div className="cluster-between" style={{ width: '100%' }}>
                <Button
                  variant="secondary"
                  size="sm"
                  leftIcon={<IconArrowLeft size={15} />}
                  disabled={examRunner.currentIndex === 0}
                  onClick={examRunner.prevQuestion}
                >
                  Önceki Soru
                </Button>
                <div className="cluster-sm">
                  {currentAns?.selectedKey ? (
                    <Button
                      variant="ghost"
                      size="sm"
                      leftIcon={<IconX size={15} />}
                      onClick={() => examRunner.selectOption(null)}
                    >
                      Boş Bırak
                    </Button>
                  ) : null}
                  {examRunner.currentIndex < examRunner.questions.length - 1 ? (
                    <Button
                      variant="primary"
                      size="sm"
                      rightIcon={<IconArrowRight size={15} />}
                      onClick={examRunner.nextQuestion}
                    >
                      Sonraki Soru
                    </Button>
                  ) : (
                    <Button
                      variant="primary"
                      size="sm"
                      leftIcon={<IconCheck size={15} />}
                      onClick={() => setFinishModalOpen(true)}
                    >
                      Sınavı Tamamla
                    </Button>
                  )}
                </div>
              </div>
            }
          >
            <div className="stack">
              {q.svgDiagram ? (
                <SvgStage
                  svg={q.svgDiagram}
                  title="Soru Diyagramı"
                  maxHeight={260}
                />
              ) : null}

              <p
                className="reading-surface"
                style={{ fontWeight: 'var(--weight-medium)' }}
              >
                {q.stem}
              </p>

              <div
                className="stack-xs"
                role="radiogroup"
                aria-label={`Soru ${examRunner.currentIndex + 1} seçenekleri`}
              >
                {q.options.map((opt) => {
                  const isSelected = currentAns?.selectedKey === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      data-state={isSelected ? 'selected' : undefined}
                      onClick={() =>
                        examRunner.selectOption(isSelected ? null : opt.key)
                      }
                      className="ds-option-btn"
                    >
                      <span className="ds-option-key" aria-hidden="true">
                        {opt.key}
                      </span>
                      <span className="min-w-0" style={{ flex: 1 }}>
                        {opt.text}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Card>

          {/* Right Rail: Question Jump Grid + Optical Form Strip */}
          <aside className="stack" aria-label="Soru gezgini ve optik form">
            <div className="ds-panel stack-sm">
              <div className="cluster-between">
                <strong className="text-sm">Soru Haritası</strong>
                <span className="text-xs text-muted tabular-nums">
                  {liveCounts.answered}D · {liveCounts.blank}B ·{' '}
                  {liveCounts.flagged}İ
                </span>
              </div>
              <div className="ds-unit-pills">
                {examRunner.questions.map((item, idx) => {
                  const ans = examRunner.answers[item.id];
                  const isCurrent = idx === examRunner.currentIndex;
                  const isAnswered = Boolean(ans?.selectedKey);
                  const isFlagged = Boolean(ans?.flagged);
                  let pillClass = 'ds-unit-pill';
                  if (isCurrent) pillClass += ' is-active';
                  else if (isAnswered) pillClass += ' is-done';
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={pillClass}
                      aria-current={isCurrent ? 'true' : undefined}
                      aria-label={`Soru ${idx + 1}${isAnswered ? `, işaretlenen ${ans?.selectedKey}` : ', boş'}${isFlagged ? ', gözden geçirilecek' : ''}`}
                      style={
                        isFlagged && !isCurrent
                          ? { borderColor: 'var(--warn)', borderWidth: 2 }
                          : undefined
                      }
                      onClick={() => examRunner.goToQuestion(idx)}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="ds-optical-grid" aria-label="Optik cevap şeridi">
              <div className="cluster-between">
                <strong className="text-sm">Optik Form</strong>
                <span className="text-xs text-muted tabular-nums">
                  {liveCounts.answered}/{examRunner.questions.length}
                </span>
              </div>
              <div
                className="stack-xs"
                style={{ maxHeight: '22rem', overflowY: 'auto' }}
              >
                {examRunner.questions.map((item, idx) => {
                  const ans = examRunner.answers[item.id];
                  const isCurrent = idx === examRunner.currentIndex;
                  return (
                    <div
                      key={item.id}
                      className={
                        isCurrent ? 'ds-optical-row is-active' : 'ds-optical-row'
                      }
                    >
                      <button
                        type="button"
                        className="ds-optical-num"
                        style={{
                          background: 'none',
                          border: 0,
                          cursor: 'pointer',
                          padding: 0,
                        }}
                        onClick={() => examRunner.goToQuestion(idx)}
                      >
                        {idx + 1}.
                      </button>
                      <div className="ds-optical-options">
                        {OPTION_KEYS.map((key) => {
                          const selected = ans?.selectedKey === key;
                          return (
                            <button
                              key={key}
                              type="button"
                              className={[
                                'ds-optical-bubble',
                                selected ? 'is-selected' : '',
                                ans?.flagged && !selected ? 'is-flagged' : '',
                              ]
                                .filter(Boolean)
                                .join(' ')}
                              style={{
                                width: '1.75rem',
                                height: '1.75rem',
                                fontSize: 'var(--text-xs)',
                              }}
                              aria-label={`Soru ${idx + 1} şık ${key}`}
                              aria-pressed={selected}
                              onClick={() => {
                                examRunner.goToQuestion(idx);
                                examRunner.selectOption(selected ? null : key);
                              }}
                            >
                              {key}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>

        {/* Finish Confirmation Modal */}
        <Modal
          open={finishModalOpen}
          onClose={() => setFinishModalOpen(false)}
          title="Deneme Sınavını Bitir"
          description="Sınavı tamamladığında net puanın hesaplanır, yanlış ve boş bıraktığın sorular otomatik Hata Kutusuna eklenir."
          size="sm"
          footer={
            <>
              <Button
                variant="secondary"
                onClick={() => setFinishModalOpen(false)}
              >
                Sınava Dön
              </Button>
              <Button
                variant="primary"
                leftIcon={<IconCheck size={16} />}
                onClick={() => void handleCompleteExam()}
              >
                Bitir ve Puanla
              </Button>
            </>
          }
        >
          <div className="ds-stat-strip">
            <div className="ds-stat-item">
              <span className="ds-stat-label">Yanıtlanan</span>
              <span className="ds-stat-value tabular-nums">
                {liveCounts.answered}
              </span>
            </div>
            <div className="ds-stat-item">
              <span className="ds-stat-label">Boş</span>
              <span className="ds-stat-value tabular-nums">
                {liveCounts.blank}
              </span>
            </div>
            <div className="ds-stat-item">
              <span className="ds-stat-label">İşaretli</span>
              <span className="ds-stat-value tabular-nums">
                {liveCounts.flagged}
              </span>
            </div>
          </div>
        </Modal>
      </article>
    );
  }

  // ---------------------- COMPLETED EXAM REPORT VIEW ----------------------
  if (viewMode === 'report' && examRunner.session && examRunner.summary) {
    const summary = examRunner.summary;
    return (
      <article className="stack-lg ds-panel-enter">
        <header className="cluster-between">
          <div className="stack-xs">
            <div className="cluster-sm">
              <Badge tone="success" icon={<IconCheck size={13} />}>
                Sınav Tamamlandı
              </Badge>
              <Badge tone="neutral">
                {MODE_LABELS[examRunner.session.config.mode]}
              </Badge>
            </div>
            <h1>{examRunner.session.config.title}</h1>
            <p className="text-muted">
              Yanlış ve boş bıraktığın sorular tekrar planı için Hata Kutusuna
              eklendi, kazanım verilerin Analiz sayfasına işlendi.
            </p>
          </div>
          <div className="cluster-sm">
            {activeGenerated ? (
              <Button
                variant="secondary"
                leftIcon={<IconPrinter size={16} />}
                onClick={() => handlePrintBooklet(activeGenerated)}
              >
                ÖSYM PDF Kitapçığı Yazdır
              </Button>
            ) : null}
            <Button
              variant="primary"
              leftIcon={<IconFileText size={16} />}
              onClick={() => setViewMode('builder')}
            >
              Yeni Deneme Oluştur
            </Button>
          </div>
        </header>

        <section className="ds-stat-strip" aria-label="Sınav sonuç özeti">
          <div className="ds-stat-item">
            <span className="ds-stat-label">Net Puan</span>
            <span className="ds-stat-value tabular-nums">{summary.net}</span>
            <span className="ds-stat-delta">
              {examRunner.session.config.scoringMode === 'yks_net'
                ? '4 Yanlış 1 Doğruyu Götürür'
                : 'Ham Doğru Sayısı'}
            </span>
          </div>
          <div className="ds-stat-item">
            <span className="ds-stat-label">Doğru / Yanlış / Boş</span>
            <span className="ds-stat-value tabular-nums">
              {summary.correct} / {summary.wrong} / {summary.blank}
            </span>
            <span className="ds-stat-delta tabular-nums">
              Toplam {summary.totalQuestions} soru
            </span>
          </div>
          <div className="ds-stat-item">
            <span className="ds-stat-label">Ham Puan (100 üzerinden)</span>
            <span className="ds-stat-value tabular-nums">
              {summary.rawScore}
            </span>
            <span className="ds-stat-delta tabular-nums">
              İşaretlenenlerde doğruluk %{summary.accuracyPercent}
            </span>
          </div>
        </section>

        {/* Weekly Simultaneous Exam Percentile & Peer Comparison */}
        {weeklyReport ? (
          <section className="ds-panel stack" aria-label="Haftalık Türkiye tahmini">
            <div className="stack-xs">
              <h2>
                Haftalık Türkiye Geneli Tahmini ({weeklyReport.percentile.weekKey})
              </h2>
              <p className="text-sm text-muted">
                Bu haftanın deterministik sınavı için normal dağılım tabanlı
                tahmini yüzdelik dilim ve arkadaş karşılaştırması.
              </p>
            </div>

            <div className="ds-stat-strip">
              <div className="ds-stat-item">
                <span className="ds-stat-label">Yüzdelik Dilim</span>
                <span className="ds-stat-value tabular-nums">
                  %{weeklyReport.percentile.percentile}
                </span>
              </div>
              <div className="ds-stat-item">
                <span className="ds-stat-label">Tahmini Sıra</span>
                <span className="ds-stat-value tabular-nums">
                  {weeklyReport.percentile.estimatedRank} /{' '}
                  {weeklyReport.percentile.simulatedParticipants}
                </span>
              </div>
              <div className="ds-stat-item">
                <span className="ds-stat-label">Haftalık Medyan Net</span>
                <span className="ds-stat-value tabular-nums">
                  {weeklyReport.percentile.medianNet}
                </span>
              </div>
            </div>

            <div className="grid-2">
              <div className="ds-field">
                <label htmlFor="weekly-my-code" className="ds-label">
                  Paylaşılabilir Sonuç Kodun
                </label>
                <div className="cluster-sm">
                  <input
                    id="weekly-my-code"
                    type="text"
                    readOnly
                    className="ds-input"
                    style={{ flex: 1 }}
                    value={weeklyReport.shareCode}
                  />
                  <Button
                    size="sm"
                    variant="secondary"
                    leftIcon={codeCopied ? <IconCheck size={15} /> : undefined}
                    onClick={() => void handleCopyWeeklyCode()}
                  >
                    {codeCopied ? 'Kopyalandı' : 'Kopyala'}
                  </Button>
                </div>
              </div>

              <div className="ds-field">
                <label htmlFor="weekly-peer-code" className="ds-label">
                  Arkadaşının Koduyla Karşılaştır
                </label>
                <div className="cluster-sm">
                  <input
                    id="weekly-peer-code"
                    type="text"
                    className="ds-input"
                    style={{ flex: 1 }}
                    placeholder="WEEKLY-v1-..."
                    value={peerWeeklyCode}
                    onChange={(e) => setPeerWeeklyCode(e.target.value)}
                  />
                  <Button
                    size="sm"
                    variant="primary"
                    onClick={handleComparePeerCode}
                  >
                    Karşılaştır
                  </Button>
                </div>
                {peerError ? <span className="ds-error">{peerError}</span> : null}
              </div>
            </div>

            {peerComparison ? (
              <div className="ds-callout">
                <div className="stack-xs">
                  <strong>
                    {peerComparison.peer.playerName} ile Karşılaştırma (
                    {peerComparison.result.sameWeek
                      ? 'Aynı Hafta & Sınıf'
                      : 'Farklı Hafta / Sınıf'}
                    )
                  </strong>
                  <p className="text-sm tabular-nums">
                    Senin Netin: {weeklyReport.payload.net} · Rakip Neti:{' '}
                    {peerComparison.peer.net} · Fark:{' '}
                    {peerComparison.result.netDiff >= 0
                      ? `+${peerComparison.result.netDiff}`
                      : peerComparison.result.netDiff}{' '}
                    net · Sonuç:{' '}
                    {peerComparison.result.winner === 'mine'
                      ? 'Sen Öndesin'
                      : peerComparison.result.winner === 'peer'
                        ? `${peerComparison.peer.playerName} Önde`
                        : 'Berabere'}
                  </p>
                </div>
              </div>
            ) : null}
          </section>
        ) : null}

        {/* Editorial Ledger Solution Review */}
        <section className="ds-panel stack" aria-label="Soru bazlı çözüm incelemesi">
          <div className="cluster-between">
            <h2>Soru Bazlı Çözüm İncelemesi</h2>
            <div className="cluster-sm">
              <Link to="/hata-kutusu" className="ds-btn ds-btn--soft ds-btn--sm">
                <IconArchive size={15} />
                <span>Hata Kutusunda Tekrar Et</span>
              </Link>
              <Link to="/analiz" className="ds-btn ds-btn--secondary ds-btn--sm">
                <IconBarChart size={15} />
                <span>Kazanım Röntgeni</span>
              </Link>
            </div>
          </div>

          <div className="ds-ledger">
            {examRunner.questions.map((q, idx) => {
              const ans = examRunner.answers[q.id];
              const statusTone: BadgeTone = ans?.isCorrect
                ? 'success'
                : ans?.isBlank || !ans?.selectedKey
                  ? 'warn'
                  : 'danger';
              const statusLabel = ans?.isCorrect
                ? 'Doğru'
                : ans?.isBlank || !ans?.selectedKey
                  ? 'Boş'
                  : `Yanlış (${ans.selectedKey})`;

              return (
                <div
                  key={q.id}
                  className="ds-ledger-row cv-auto"
                  style={{ flexDirection: 'column', alignItems: 'stretch' }}
                >
                  <div className="cluster-between">
                    <div className="cluster-sm">
                      <Badge tone="neutral" className="tabular-nums">
                        #{idx + 1}
                      </Badge>
                      <Badge tone={statusTone}>{statusLabel}</Badge>
                      <Badge tone="success">Doğru: {q.correctKey}</Badge>
                      <span className="ds-course-code">{q.kazanimCode}</span>
                    </div>
                    <span className="text-xs text-muted tabular-nums">
                      {Math.round((ans?.timeMs ?? 0) / 1000)} sn
                    </span>
                  </div>

                  {q.svgDiagram ? (
                    <SvgStage svg={q.svgDiagram} maxHeight={200} />
                  ) : null}
                  <p className="reading-surface">{q.stem}</p>

                  <details>
                    <summary
                      className="text-sm text-accent"
                      style={{ cursor: 'pointer', fontWeight: 500 }}
                    >
                      Çözüm adımlarını göster ({q.solutionSteps.length} adım)
                    </summary>
                    <ol
                      className="stack-xs text-sm"
                      style={{ marginBlockStart: 'var(--space-2)' }}
                    >
                      {q.solutionSteps.map((step, sIdx) => (
                        <li key={sIdx}>{step}</li>
                      ))}
                    </ol>
                  </details>
                </div>
              );
            })}
          </div>
        </section>
      </article>
    );
  }

  // ---------------------- EXAM BUILDER & HISTORY VIEW ----------------------
  const tabItems: TabItem[] = [
    {
      id: 'sarmal',
      label: 'Sarmal Deneme',
      content: (
        <section className="ds-panel stack">
          <div className="stack-xs">
            <h2>Sarmal Deneme Oluşturucu</h2>
            <p className="text-sm text-muted">
              Sınıf düzeyine göre önceki konu ve sınıfları dengeli biçimde
              harmanlar.
            </p>
          </div>

          <div className="ds-callout">
            <IconInfo size={16} />
            <p className="text-sm">
              {sarmalGrade === 9
                ? '9. Sınıf Sarmal: Üniteler arasında kümülatif ve dengeli dağılım uygular.'
                : sarmalGrade === 10
                  ? '10. Sınıf Sarmal: %70 oranında 10. sınıf konuları, %30 oranında 9. sınıf tekrar soruları içerir.'
                  : '11. Sınıf Sarmal: %60 oranında seçtiğin alana (AYT) uygun 11. sınıf soruları, %40 oranında TYT (9–10. sınıf) soruları içerir.'}
            </p>
          </div>

          <div className="grid-2">
            <div className="ds-field">
              <span className="ds-label">Sınıf</span>
              <div
                className="ds-segmented ds-segmented--full"
                role="group"
                aria-label="Sarmal deneme sınıfı"
              >
                {([9, 10, 11] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    className="ds-segmented-btn"
                    aria-pressed={sarmalGrade === g}
                    onClick={() => setSarmalGrade(g)}
                  >
                    {g}. Sınıf
                  </button>
                ))}
              </div>
            </div>

            <div className="ds-field">
              <span className="ds-label">Puanlama Sistemi</span>
              <div
                className="ds-segmented ds-segmented--full"
                role="group"
                aria-label="Sarmal puanlama sistemi"
              >
                <button
                  type="button"
                  className="ds-segmented-btn"
                  aria-pressed={sarmalScoring === 'yks_net'}
                  onClick={() => setSarmalScoring('yks_net')}
                >
                  YKS 4Y 1D Net
                </button>
                <button
                  type="button"
                  className="ds-segmented-btn"
                  aria-pressed={sarmalScoring === 'raw'}
                  onClick={() => setSarmalScoring('raw')}
                >
                  Okul Ham Puan
                </button>
              </div>
            </div>
          </div>

          <div className="grid-2">
            <div className="ds-field">
              <span className="ds-label">Soru Sayısı</span>
              <div
                className="ds-segmented"
                role="group"
                aria-label="Sarmal soru sayısı"
                style={{ flexWrap: 'wrap' }}
              >
                {[10, 15, 20, 30, 40].map((n) => (
                  <button
                    key={n}
                    type="button"
                    className="ds-segmented-btn tabular-nums"
                    aria-pressed={sarmalCount === n}
                    onClick={() => setSarmalCount(n)}
                  >
                    {n} Soru
                  </button>
                ))}
              </div>
            </div>

            {sarmalGrade === 11 ? (
              <div className="ds-field">
                <label htmlFor="sarmal-track" className="ds-label">
                  11. Sınıf Alanı (AYT)
                </label>
                <select
                  id="sarmal-track"
                  className="ds-select"
                  value={sarmalTrack}
                  onChange={(e) => setSarmalTrack(e.target.value as Track)}
                >
                  {(Object.keys(TRACK_LABELS) as Track[]).map((t) => (
                    <option key={t} value={t}>
                      {TRACK_LABELS[t]}
                    </option>
                  ))}
                </select>
              </div>
            ) : null}
          </div>

          <label className="cluster-sm" style={{ cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={sarmalParametric}
              onChange={(e) => setSarmalParametric(e.target.checked)}
            />
            <span className="text-sm">
              Parametrik ikiz soruları da havuza dahil et (her denemede yeni
              sayısal sorular)
            </span>
          </label>

          <div className="cluster">
            <Button
              variant="primary"
              leftIcon={<IconPlay size={16} />}
              isLoading={isGenerating}
              onClick={() => void buildSarmal('start')}
            >
              Sarmal Denemeyi Başlat
            </Button>
            <Button
              variant="secondary"
              leftIcon={<IconPrinter size={16} />}
              disabled={isGenerating}
              onClick={() => void buildSarmal('print')}
            >
              ÖSYM / Yazılı PDF Kitapçığı Yazdır
            </Button>
          </div>
        </section>
      ),
    },
    {
      id: 'custom',
      label: 'Özel Deneme Üretici',
      content: (
        <section className="ds-panel stack">
          <div className="stack-xs">
            <h2>Özel Deneme Üretici</h2>
            <p className="text-sm text-muted">
              Ders, süre, zorluk ağırlığı ve puanlama türünü kendi hedefine göre
              ayarla.
            </p>
          </div>

          <div className="grid-3">
            <div className="ds-field">
              <span className="ds-label">Sınıf</span>
              <div
                className="ds-segmented ds-segmented--full"
                role="group"
                aria-label="Özel deneme sınıfı"
              >
                {([9, 10, 11] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    className="ds-segmented-btn"
                    aria-pressed={customGrade === g}
                    onClick={() => setCustomGrade(g)}
                  >
                    {g}. Sınıf
                  </button>
                ))}
              </div>
            </div>

            <div className="ds-field">
              <label htmlFor="custom-count" className="ds-label">
                Soru Sayısı
              </label>
              <input
                id="custom-count"
                type="number"
                min={5}
                max={60}
                className="ds-input tabular-nums"
                value={customCount}
                onChange={(e) =>
                  setCustomCount(
                    Math.max(5, Math.min(60, Number(e.target.value) || 10)),
                  )
                }
              />
            </div>

            <div className="ds-field">
              <label htmlFor="custom-duration" className="ds-label">
                Süre (Dakika)
              </label>
              <input
                id="custom-duration"
                type="number"
                min={5}
                max={180}
                className="ds-input tabular-nums"
                value={customDuration}
                onChange={(e) =>
                  setCustomDuration(
                    Math.max(5, Math.min(180, Number(e.target.value) || 20)),
                  )
                }
              />
            </div>
          </div>

          {/* Subject Multi-Select */}
          <div className="ds-field">
            <div className="cluster-between">
              <span className="ds-label">
                Ders Seçimi ({customSubjects.length} seçili)
              </span>
              <div className="cluster-sm">
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() =>
                    setCustomSubjects([...GRADE_SUBJECT_IDS[customGrade]])
                  }
                >
                  Tümünü Seç
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setCustomSubjects([])}
                >
                  Temizle
                </Button>
              </div>
            </div>
            <div className="cluster-sm">
              {GRADE_SUBJECT_IDS[customGrade].map((id) => {
                const selected = customSubjects.includes(id);
                return (
                  <Button
                    key={id}
                    size="sm"
                    variant={selected ? 'primary' : 'outline'}
                    leftIcon={selected ? <IconCheck size={14} /> : undefined}
                    aria-pressed={selected}
                    onClick={() => toggleCustomSubject(id)}
                  >
                    {SUBJECT_LABELS[id]}
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Difficulty Weights */}
          <div className="ds-field">
            <span className="ds-label">Zorluk Dağılımı Ağırlıkları</span>
            <div className="grid-2">
              {(['kazanim', 'standart', 'yeni_nesil', 'derece'] as const).map(
                (tier) => (
                  <div key={tier} className="ds-field">
                    <div className="cluster-between">
                      <label htmlFor={`weight-${tier}`} className="text-sm">
                        {DIFFICULTY_LABELS[tier]}
                      </label>
                      <span className="ds-course-code tabular-nums">
                        {customWeights[tier]}
                      </span>
                    </div>
                    <input
                      id={`weight-${tier}`}
                      type="range"
                      min={0}
                      max={100}
                      step={5}
                      className="ds-slider"
                      value={customWeights[tier]}
                      onChange={(e) =>
                        setCustomWeights((prev) => ({
                          ...prev,
                          [tier]: Number(e.target.value),
                        }))
                      }
                    />
                  </div>
                ),
              )}
            </div>
          </div>

          <div className="grid-2">
            <div className="ds-field">
              <span className="ds-label">Puanlama Modu</span>
              <div
                className="ds-segmented ds-segmented--full"
                role="group"
                aria-label="Özel deneme puanlama modu"
              >
                <button
                  type="button"
                  className="ds-segmented-btn"
                  aria-pressed={customScoring === 'yks_net'}
                  onClick={() => setCustomScoring('yks_net')}
                >
                  YKS 4Y 1D Net
                </button>
                <button
                  type="button"
                  className="ds-segmented-btn"
                  aria-pressed={customScoring === 'raw'}
                  onClick={() => setCustomScoring('raw')}
                >
                  Okul Ham Puan
                </button>
              </div>
            </div>

            <div className="ds-field" style={{ justifyContent: 'flex-end' }}>
              <label className="cluster-sm" style={{ cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={customParametric}
                  onChange={(e) => setCustomParametric(e.target.checked)}
                />
                <span className="text-sm">
                  Parametrik ikiz soruları dahil et
                </span>
              </label>
            </div>
          </div>

          <div className="cluster">
            <Button
              variant="primary"
              leftIcon={<IconPlay size={16} />}
              isLoading={isGenerating}
              onClick={() => void buildCustom('start')}
            >
              Özel Denemeyi Başlat
            </Button>
            <Button
              variant="secondary"
              leftIcon={<IconPrinter size={16} />}
              disabled={isGenerating}
              onClick={() => void buildCustom('print')}
            >
              ÖSYM / Yazılı PDF Kitapçığı Yazdır
            </Button>
          </div>
        </section>
      ),
    },
    {
      id: 'weekly',
      label: 'Haftalık Eşzamanlı',
      badge: weekInfo.key,
      content: (
        <section className="ds-panel stack">
          <div className="stack-xs">
            <h2>Haftalık Eşzamanlı Türkiye Denemesi · {weekInfo.key}</h2>
            <p className="text-sm text-muted">
              Aynı hafta giren her öğrenci aynı deterministik soru kitapçığını
              çözer; bitişte tahmini yüzdelik dilim ve paylaşılabilir karşılaştırma
              kodu üretilir.
            </p>
          </div>

          <div className="grid-2">
            <div className="ds-field">
              <span className="ds-label">Sınıf</span>
              <div
                className="ds-segmented ds-segmented--full"
                role="group"
                aria-label="Haftalık deneme sınıfı"
              >
                {([9, 10, 11] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    className="ds-segmented-btn"
                    aria-pressed={weeklyGrade === g}
                    onClick={() => setWeeklyGrade(g)}
                  >
                    {g}. Sınıf
                  </button>
                ))}
              </div>
            </div>

            <div className="ds-field">
              <span className="ds-label">Soru Sayısı</span>
              <div
                className="ds-segmented ds-segmented--full"
                role="group"
                aria-label="Haftalık soru sayısı"
              >
                {[15, 20, 30].map((n) => (
                  <button
                    key={n}
                    type="button"
                    className="ds-segmented-btn tabular-nums"
                    aria-pressed={weeklyCount === n}
                    onClick={() => setWeeklyCount(n)}
                  >
                    {n} Soru
                  </button>
                ))}
              </div>
            </div>
          </div>

          {weeklyGrade === 11 ? (
            <div className="ds-field">
              <label htmlFor="weekly-track" className="ds-label">
                11. Sınıf Alanı (AYT)
              </label>
              <select
                id="weekly-track"
                className="ds-select"
                value={weeklyTrack}
                onChange={(e) => setWeeklyTrack(e.target.value as Track)}
              >
                {(Object.keys(TRACK_LABELS) as Track[]).map((t) => (
                  <option key={t} value={t}>
                    {TRACK_LABELS[t]}
                  </option>
                ))}
              </select>
            </div>
          ) : null}

          <div className="cluster">
            <Button
              variant="primary"
              leftIcon={<IconPlay size={16} />}
              isLoading={isGenerating}
              onClick={() => void buildWeekly('start')}
            >
              Haftalık Denemeye Gir
            </Button>
            <Button
              variant="secondary"
              leftIcon={<IconPrinter size={16} />}
              disabled={isGenerating}
              onClick={() => void buildWeekly('print')}
            >
              Haftalık PDF Kitapçığı Yazdır
            </Button>
          </div>
        </section>
      ),
    },
    {
      id: 'history',
      label: 'Geçmiş Denemeler',
      badge: pastSessions.length,
      content:
        pastSessions.length === 0 ? (
          <EmptyState
            title="Henüz tamamlanmış deneme kaydı yok"
            description="Sarmal, özel veya haftalık bir deneme tamamladığında tüm net ve doğruluk geçmişin burada saklanır."
            action={
              <Button
                variant="primary"
                leftIcon={<IconPlay size={16} />}
                onClick={() => setActiveTab('sarmal')}
              >
                İlk Sarmal Denemeni Başlat
              </Button>
            }
          />
        ) : (
          <section className="ds-panel stack-sm">
            <div className="cluster-between">
              <strong className="text-sm">Tamamlanan Denemeler</strong>
              <span className="text-xs text-muted tabular-nums">
                {pastSessions.length} oturum
              </span>
            </div>
            <div className="ds-ledger">
              {pastSessions.map((item) => (
                <div key={item.id} className="ds-ledger-row">
                  <div className="stack-xs min-w-0" style={{ flex: 1 }}>
                    <div className="cluster-sm">
                      <strong>{item.config.title}</strong>
                      <Badge tone="neutral">
                        {MODE_LABELS[item.config.mode]}
                      </Badge>
                    </div>
                    <span className="text-xs text-muted">
                      {formatDateTR(item.completedAt ?? item.startedAt)}
                    </span>
                  </div>
                  <div className="cluster-sm">
                    <span className="text-xs text-muted tabular-nums">
                      {item.summary
                        ? `${item.summary.correct}D · ${item.summary.wrong}Y · ${item.summary.blank}B`
                        : '—'}
                    </span>
                    <Badge tone="accent" className="tabular-nums">
                      {item.summary ? `${item.summary.net} net` : '—'}
                    </Badge>
                    {item.summary ? (
                      <Badge tone="neutral" className="tabular-nums">
                        %{item.summary.accuracyPercent}
                      </Badge>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ),
    },
  ];

  return (
    <article className="stack-lg ds-panel-enter">
      <header className="cluster-between">
        <div className="stack-xs">
          <h1>{meta.h1}</h1>
          <p className="text-muted prose">
            Sarmal, özel veya haftalık eşzamanlı deneme sınavlarını çevrimdışı
            çöz; dilediğin sınavı tek tıkla iki sütunlu A4 ÖSYM kitapçığı ve
            optik formla yazdır.
          </p>
        </div>
        <div className="cluster-sm">
          <Link
            to="/soru-bankasi"
            className="ds-btn ds-btn--secondary ds-btn--sm"
          >
            <IconClipboardCheck size={15} />
            <span>Soru Bankası</span>
          </Link>
          <Link to="/analiz" className="ds-btn ds-btn--soft ds-btn--sm">
            <IconBarChart size={15} />
            <span>Analiz</span>
          </Link>
        </div>
      </header>

      {statusMessage ? (
        <div className="ds-callout ds-callout--warn" role="alert">
          {statusMessage}
        </div>
      ) : null}

      <Tabs
        items={tabItems}
        value={activeTab}
        onChange={setActiveTab}
        ariaLabel="Deneme sınavı modları"
      />
    </article>
  );
}

export default ExamPage;
