import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  IconArchive,
  IconArrowLeft,
  IconArrowRight,
  IconCheck,
  IconClipboardCheck,
  IconClock,
  IconFileText,
  IconInfo,
  IconLayers,
  IconPrinter,
  IconRefresh,
  IconRotateCw,
  IconX,
  SvgStage,
  type BadgeTone,
} from '../components/ui';
import { getAudioTrackById } from '../data/audioCatalog';
import { loadGradeCurriculum } from '../data/curriculum/loader';
import { recordAdaptiveOutcome } from '../engines/adaptive';
import { recordMistake } from '../engines/errorBox';
import {
  generateParametricSet,
  generateTwinForTemplate,
  PARAMETRIC_TEMPLATES,
} from '../engines/parametric';
import { openBookletPrintDialog } from '../engines/pdfGenerator';
import {
  buildQuestionTelemetry,
  QuestionTimerTracker,
  recordTelemetryItem,
} from '../engines/telemetry';
import { useStorage } from '../hooks';
import {
  buildQuizSchema,
  GRADE_SUBJECT_IDS,
  parseGradeParam,
  slugToSubjectId,
  SUBJECT_LABELS,
  usePageSeo,
} from '../seo';
import { getAllItems } from '../storage/indexedDb';
import type {
  AdaptiveRating,
  CommunityQuestionDraft,
  DifficultyTier,
  ExamAttemptAnswer,
  Grade,
  OptionKey,
  ParametricTemplate,
  Question,
  SubjectCurriculum,
  SubjectId,
} from '../types';

type PoolSourceFilter = 'all' | 'core' | 'parametric' | 'community';
type DifficultyFilter = 'all' | DifficultyTier;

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

const SOURCE_LABELS: Record<'core' | 'parametric' | 'community', string> = {
  core: 'Sabit Havuz',
  parametric: 'Parametrik İkiz',
  community: 'Topluluk',
};

function formatElapsed(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function parseParametricMeta(
  question: Question,
): { template: ParametricTemplate; seed: number } | null {
  for (const tpl of PARAMETRIC_TEMPLATES) {
    const prefix = `${tpl.id}-`;
    if (question.id.startsWith(prefix)) {
      const seedPart = Number.parseInt(question.id.slice(prefix.length), 10);
      return {
        template: tpl,
        seed: Number.isFinite(seedPart) ? seedPart : 101,
      };
    }
  }
  return null;
}

function findMatchingTemplate(question: Question): {
  template: ParametricTemplate;
  seed: number;
} | null {
  const exact = parseParametricMeta(question);
  if (exact) return exact;

  const sameTopic = PARAMETRIC_TEMPLATES.find(
    (t) =>
      t.grade === question.grade &&
      t.subjectId === question.subjectId &&
      t.topicId === question.topicId,
  );
  if (sameTopic) {
    return { template: sameTopic, seed: Date.now() & 0xffff };
  }

  const sameDifficulty = PARAMETRIC_TEMPLATES.find(
    (t) =>
      t.grade === question.grade &&
      t.subjectId === question.subjectId &&
      t.difficulty === question.difficulty,
  );
  if (sameDifficulty) {
    return { template: sameDifficulty, seed: Date.now() & 0xffff };
  }

  const sameSubject = PARAMETRIC_TEMPLATES.find(
    (t) => t.grade === question.grade && t.subjectId === question.subjectId,
  );
  if (sameSubject) {
    return { template: sameSubject, seed: Date.now() & 0xffff };
  }

  return null;
}

function playSfx(trackId: 'correct-ding' | 'wrong-thud', muted: boolean): void {
  if (muted || typeof Audio === 'undefined') return;
  const track = getAudioTrackById(trackId);
  if (!track) return;
  try {
    const audio = new Audio(track.src);
    audio.volume = track.defaultVolume;
    void audio.play().catch(() => {});
  } catch {
    // Ignore audio errors in headless environments
  }
}

export function QuestionBankPage() {
  const quizSchema = useMemo(
    () =>
      buildQuizSchema({
        title: 'Dört Kademeli Soru Bankası',
        description:
          'Kazanım, standart, yeni nesil ve derece düzeyindeki 9, 10 ve 11. sınıf soruları.',
        canonicalPath: '/soru-bankasi',
      }),
    [],
  );
  const meta = usePageSeo('/soru-bankasi', undefined, quizSchema);

  const [searchParams] = useSearchParams();
  const { preferences, recordDailyActivity } = useStorage();

  const initialGrade: Grade =
    parseGradeParam(searchParams.get('grade') ?? undefined) ??
    preferences.selectedGrade;
  const initialSubject: SubjectId | 'all' =
    slugToSubjectId(searchParams.get('subject') ?? undefined) ?? 'all';
  const initialDifficultyParam = searchParams.get('difficulty');
  const initialDifficulty: DifficultyFilter =
    initialDifficultyParam === 'kazanim' ||
    initialDifficultyParam === 'standart' ||
    initialDifficultyParam === 'yeni_nesil' ||
    initialDifficultyParam === 'derece'
      ? initialDifficultyParam
      : 'all';

  const [grade, setGrade] = useState<Grade>(initialGrade);
  const [subjectFilter, setSubjectFilter] = useState<SubjectId | 'all'>(
    initialSubject,
  );
  const [unitFilter, setUnitFilter] = useState<string>('all');
  const [topicFilter, setTopicFilter] = useState<string>('all');
  const [difficultyFilter, setDifficultyFilter] =
    useState<DifficultyFilter>(initialDifficulty);
  const [poolFilter, setPoolFilter] = useState<PoolSourceFilter>('all');
  const [requestedCount, setRequestedCount] = useState<number>(0); // 0 = tüm eşleşenler

  const [curriculum, setCurriculum] = useState<SubjectCurriculum[]>([]);
  const [communityDrafts, setCommunityDrafts] = useState<
    CommunityQuestionDraft[]
  >([]);
  const [isLoading, setIsLoading] = useState(true);
  const [parametricSeed, setParametricSeed] = useState<number>(2026);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [twinOverride, setTwinOverride] = useState<{
    question: Question;
    templateId: string;
    seed: number;
    twinCount: number;
  } | null>(null);

  const [selectedKey, setSelectedKey] = useState<OptionKey | null>(null);
  const [submittedAttempt, setSubmittedAttempt] =
    useState<ExamAttemptAnswer | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [switchCount, setSwitchCount] = useState(0);
  const [addedToErrorBox, setAddedToErrorBox] = useState(false);
  const [eloFeedback, setEloFeedback] = useState<AdaptiveRating | null>(null);
  const [sessionStats, setSessionStats] = useState({
    solved: 0,
    correct: 0,
    wrong: 0,
    blank: 0,
  });

  const trackerRef = useRef<QuestionTimerTracker>(new QuestionTimerTracker());

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    Promise.all([loadGradeCurriculum(grade), getAllItems('userQuestions')])
      .then(([subjects, drafts]) => {
        if (cancelled) return;
        setCurriculum(subjects);
        setCommunityDrafts(drafts);
      })
      .catch(() => {
        if (cancelled) return;
        setCurriculum([]);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [grade]);

  useEffect(() => {
    if (
      subjectFilter !== 'all' &&
      !GRADE_SUBJECT_IDS[grade].includes(subjectFilter)
    ) {
      setSubjectFilter('all');
    }
    setUnitFilter('all');
    setTopicFilter('all');
  }, [grade, subjectFilter]);

  const availableUnits = useMemo(() => {
    const subjects =
      subjectFilter === 'all'
        ? curriculum
        : curriculum.filter((s) => s.id === subjectFilter);
    return subjects.flatMap((s) =>
      s.units.map((u) => ({
        id: u.id,
        title:
          subjectFilter === 'all' ? `${s.name} · ${u.title}` : u.title,
        topics: u.topics,
      })),
    );
  }, [curriculum, subjectFilter]);

  const availableTopics = useMemo(() => {
    const units =
      unitFilter === 'all'
        ? availableUnits
        : availableUnits.filter((u) => u.id === unitFilter);
    return units.flatMap((u) => u.topics);
  }, [availableUnits, unitFilter]);

  useEffect(() => {
    if (
      topicFilter !== 'all' &&
      !availableTopics.some((t) => t.id === topicFilter)
    ) {
      setTopicFilter('all');
    }
  }, [availableTopics, topicFilter]);

  const coreQuestions = useMemo<Question[]>(() => {
    const list: Question[] = [];
    for (const subj of curriculum) {
      for (const q of subj.questions) {
        list.push({ ...q, source: q.source ?? 'core' });
      }
    }
    return list;
  }, [curriculum]);

  const parametricQuestions = useMemo<Question[]>(() => {
    return generateParametricSet({
      grade,
      subjectId: subjectFilter === 'all' ? undefined : subjectFilter,
      difficulty: difficultyFilter === 'all' ? undefined : difficultyFilter,
      seed: parametricSeed,
    }).map((q) => ({ ...q, source: 'parametric' as const }));
  }, [grade, subjectFilter, difficultyFilter, parametricSeed]);

  const communityQuestions = useMemo<Question[]>(() => {
    return communityDrafts
      .map((draft) => ({ ...draft.question, source: 'community' as const }))
      .filter((q) => q.grade === grade);
  }, [communityDrafts, grade]);

  const filteredQuestions = useMemo<Question[]>(() => {
    const combined: Question[] = [];
    if (poolFilter === 'all' || poolFilter === 'core') {
      combined.push(...coreQuestions);
    }
    if (poolFilter === 'all' || poolFilter === 'parametric') {
      combined.push(...parametricQuestions);
    }
    if (poolFilter === 'all' || poolFilter === 'community') {
      combined.push(...communityQuestions);
    }

    const baseFiltered = combined.filter((q) => {
      if (subjectFilter !== 'all' && q.subjectId !== subjectFilter) {
        return false;
      }
      if (unitFilter !== 'all' && q.unitId !== unitFilter) {
        return false;
      }
      if (topicFilter !== 'all' && q.topicId !== topicFilter) {
        return false;
      }
      if (difficultyFilter !== 'all' && q.difficulty !== difficultyFilter) {
        return false;
      }
      return true;
    });

    if (requestedCount <= 0) {
      return baseFiltered;
    }

    const result: Question[] = baseFiltered.slice(0, requestedCount);

    // If user requested more questions than static pool has, top up with deterministic parametric twins
    if (
      result.length < requestedCount &&
      (poolFilter === 'all' || poolFilter === 'parametric')
    ) {
      const candidateTemplates = PARAMETRIC_TEMPLATES.filter((t) => {
        if (t.grade !== grade) return false;
        if (subjectFilter !== 'all' && t.subjectId !== subjectFilter) return false;
        if (unitFilter !== 'all' && t.unitId !== unitFilter) return false;
        if (topicFilter !== 'all' && t.topicId !== topicFilter) return false;
        if (difficultyFilter !== 'all' && t.difficulty !== difficultyFilter) {
          return false;
        }
        return true;
      });

      if (candidateTemplates.length > 0) {
        const seenIds = new Set(result.map((q) => q.id));
        let seedCursor = parametricSeed + 71;
        let guard = 0;
        while (result.length < requestedCount && guard < requestedCount * 4) {
          const tpl = candidateTemplates[guard % candidateTemplates.length];
          const { question: twin, seed: nextSeed } = generateTwinForTemplate(
            tpl.id,
            seedCursor,
          );
          seedCursor = nextSeed + 13;
          guard += 1;
          if (!seenIds.has(twin.id)) {
            seenIds.add(twin.id);
            result.push({ ...twin, source: 'parametric' });
          }
        }
      }
    }

    return result;
  }, [
    poolFilter,
    coreQuestions,
    parametricQuestions,
    communityQuestions,
    grade,
    subjectFilter,
    unitFilter,
    topicFilter,
    difficultyFilter,
    requestedCount,
    parametricSeed,
  ]);

  useEffect(() => {
    setCurrentIndex(0);
    setTwinOverride(null);
  }, [
    grade,
    subjectFilter,
    unitFilter,
    topicFilter,
    difficultyFilter,
    poolFilter,
    requestedCount,
  ]);

  const handlePrintQuestionSet = () => {
    if (filteredQuestions.length === 0) return;
    const subjectTitle =
      subjectFilter === 'all' ? 'Karma Dersler' : SUBJECT_LABELS[subjectFilter];
    const diffLabel =
      difficultyFilter === 'all'
        ? 'Karma Zorluk'
        : DIFFICULTY_LABELS[difficultyFilter];
    openBookletPrintDialog({
      title: `${grade}. Sınıf ${subjectTitle} — Özel Soru Seti`,
      subtitle: `${filteredQuestions.length} soru · ${diffLabel} · BozkırEdu Dershane`,
      grade,
      examType: 'osym_deneme',
      columns: 2,
      includeOpticalSheet: filteredQuestions.length >= 5,
      includeAnswerKey: true,
      includeSolutions: true,
      questions: filteredQuestions,
    });
  };

  const baseQuestion: Question | null = filteredQuestions[currentIndex] ?? null;
  const activeQuestion: Question | null = twinOverride?.question ?? baseQuestion;

  useEffect(() => {
    if (!activeQuestion) return;
    const tracker = new QuestionTimerTracker();
    tracker.enterQuestion(activeQuestion.id);
    trackerRef.current = tracker;
    setSelectedKey(null);
    setSubmittedAttempt(null);
    setShowHint(false);
    setElapsedMs(0);
    setSwitchCount(0);
    setAddedToErrorBox(false);
    setEloFeedback(null);
  }, [activeQuestion?.id]);

  useEffect(() => {
    if (!activeQuestion || submittedAttempt) return;
    const id = window.setInterval(() => {
      setElapsedMs(trackerRef.current.getElapsedMs(activeQuestion.id));
    }, 500);
    return () => window.clearInterval(id);
  }, [activeQuestion, submittedAttempt]);

  const handleSelectOption = useCallback(
    (key: OptionKey) => {
      if (!activeQuestion || submittedAttempt) return;
      const attempt = trackerRef.current.selectOption(activeQuestion, key);
      setSelectedKey(key);
      setSwitchCount(attempt.optionSwitches.length);
    },
    [activeQuestion, submittedAttempt],
  );

  const handleSubmit = useCallback(
    async (allowBlank = false) => {
      if (!activeQuestion || submittedAttempt) return;
      if (!allowBlank && selectedKey === null) return;

      trackerRef.current.leaveActiveQuestion();
      const attempt = trackerRef.current.buildAttemptAnswer(activeQuestion);
      setSubmittedAttempt(attempt);
      setElapsedMs(attempt.timeMs);

      playSfx(
        attempt.isCorrect ? 'correct-ding' : 'wrong-thud',
        preferences.audioMuted,
      );

      setSessionStats((prev) => ({
        solved: prev.solved + 1,
        correct: prev.correct + (attempt.isCorrect ? 1 : 0),
        wrong: prev.wrong + (!attempt.isCorrect && !attempt.isBlank ? 1 : 0),
        blank: prev.blank + (attempt.isBlank ? 1 : 0),
      }));

      recordDailyActivity(1);

      try {
        const telemetry = buildQuestionTelemetry(activeQuestion, attempt);
        await recordTelemetryItem(telemetry);

        const { subjectRating } = await recordAdaptiveOutcome(
          activeQuestion,
          attempt.isCorrect,
          { isBlank: attempt.isBlank, timeMs: attempt.timeMs },
        );
        setEloFeedback(subjectRating);

        if (!attempt.isCorrect || attempt.isBlank) {
          await recordMistake(activeQuestion, attempt.selectedKey);
          setAddedToErrorBox(true);
        }
      } catch {
        // Non-blocking storage fallback
      }
    },
    [
      activeQuestion,
      submittedAttempt,
      selectedKey,
      preferences.audioMuted,
      recordDailyActivity,
    ],
  );

  const matchingTemplate = useMemo(
    () => (activeQuestion ? findMatchingTemplate(activeQuestion) : null),
    [activeQuestion],
  );

  const handleGenerateTwin = useCallback(() => {
    if (!activeQuestion) return;
    const match = twinOverride
      ? {
          template:
            PARAMETRIC_TEMPLATES.find(
              (t) => t.id === twinOverride.templateId,
            ) ?? matchingTemplate?.template,
          seed: twinOverride.seed,
        }
      : matchingTemplate;

    if (!match?.template) return;

    const { question: twin, seed: nextSeed } = generateTwinForTemplate(
      match.template.id,
      match.seed,
    );
    setTwinOverride({
      question: { ...twin, source: 'parametric' },
      templateId: match.template.id,
      seed: nextSeed,
      twinCount: (twinOverride?.twinCount ?? 0) + 1,
    });
  }, [activeQuestion, twinOverride, matchingTemplate]);

  const goToIndex = useCallback(
    (nextIndex: number) => {
      if (filteredQuestions.length === 0) return;
      const clamped = Math.max(
        0,
        Math.min(filteredQuestions.length - 1, nextIndex),
      );
      setTwinOverride(null);
      setCurrentIndex(clamped);
    },
    [filteredQuestions.length],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'SELECT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (event.ctrlKey || event.metaKey || event.altKey) return;

      const upper = event.key.toUpperCase();
      if (
        !submittedAttempt &&
        (upper === 'A' ||
          upper === 'B' ||
          upper === 'C' ||
          upper === 'D' ||
          upper === 'E')
      ) {
        event.preventDefault();
        handleSelectOption(upper);
      } else if (event.key === 'Enter' && !submittedAttempt && selectedKey) {
        event.preventDefault();
        void handleSubmit(false);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        goToIndex(currentIndex + 1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goToIndex(currentIndex - 1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    submittedAttempt,
    selectedKey,
    handleSelectOption,
    handleSubmit,
    goToIndex,
    currentIndex,
  ]);

  const availableSubjects = GRADE_SUBJECT_IDS[grade];
  const accuracyPct =
    sessionStats.solved > 0
      ? Math.round((sessionStats.correct / sessionStats.solved) * 100)
      : 0;

  return (
    <article className="stack-lg ds-panel-enter">
      <header className="cluster-between">
        <div className="stack-xs">
          <h1>{meta.h1}</h1>
          <p className="text-muted prose">
            Kazanım, standart, yeni nesil ve derece kademelerinde sorular çöz;
            yanlışların otomatik Hata Kutusuna eklensin, parametrik şablonlarda
            tek tıkla ikiz soru üret.
          </p>
        </div>
        <div className="cluster-sm">
          <Link to="/hata-kutusu" className="ds-btn ds-btn--secondary ds-btn--sm">
            <IconArchive size={16} />
            <span>Hata Kutusu</span>
          </Link>
          <Link to="/deneme" className="ds-btn ds-btn--soft ds-btn--sm">
            <IconFileText size={16} />
            <span>Deneme Oluştur</span>
          </Link>
          <Button
            size="sm"
            variant="outline"
            disabled={filteredQuestions.length === 0}
            leftIcon={<IconPrinter size={15} />}
            onClick={handlePrintQuestionSet}
          >
            Seti PDF Yazdır ({filteredQuestions.length})
          </Button>
        </div>
      </header>

      {/* Session KPI Strip */}
      <section className="ds-stat-strip" aria-label="Oturum özeti">
        <div className="ds-stat-item">
          <span className="ds-stat-label">Filtrelenen Soru</span>
          <span className="ds-stat-value tabular-nums">
            {filteredQuestions.length}
          </span>
          <span className="ds-stat-delta">
            {grade}. sınıf ·{' '}
            {poolFilter === 'all' ? 'Tüm havuzlar' : SOURCE_LABELS[poolFilter]}
          </span>
        </div>
        <div className="ds-stat-item">
          <span className="ds-stat-label">Bu Oturumda Çözülen</span>
          <span className="ds-stat-value tabular-nums">
            {sessionStats.solved}
          </span>
          <span className="ds-stat-delta tabular-nums">
            {sessionStats.correct}D · {sessionStats.wrong}Y ·{' '}
            {sessionStats.blank}B
          </span>
        </div>
        <div className="ds-stat-item">
          <span className="ds-stat-label">Doğruluk Oranı</span>
          <span className="ds-stat-value tabular-nums">%{accuracyPct}</span>
          <span className="ds-stat-delta">
            {eloFeedback
              ? `Uyarlamalı Elo: ${eloFeedback.rating} (${DIFFICULTY_LABELS[eloFeedback.recommendedTier]})`
              : 'Elo derecesi yanıtladıkça güncellenir'}
          </span>
        </div>
      </section>

      {/* Editorial Filter Panel with Segmented Controls */}
      <section
        className="ds-panel stack"
        aria-label="Soru bankası filtreleri"
      >
        <div className="grid-2">
          <div className="ds-field">
            <span className="ds-label">Sınıf Seviyesi</span>
            <div
              className="ds-segmented ds-segmented--full"
              role="group"
              aria-label="Sınıf seçimi"
            >
              {([9, 10, 11] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  className="ds-segmented-btn"
                  aria-pressed={grade === g}
                  onClick={() => setGrade(g)}
                >
                  {g}. Sınıf
                </button>
              ))}
            </div>
          </div>

          <div className="ds-field">
            <label htmlFor="qb-subject" className="ds-label">
              Ders
            </label>
            <select
              id="qb-subject"
              className="ds-select"
              value={subjectFilter}
              onChange={(e) =>
                setSubjectFilter(e.target.value as SubjectId | 'all')
              }
            >
              <option value="all">Tüm Dersler</option>
              {availableSubjects.map((id) => (
                <option key={id} value={id}>
                  {SUBJECT_LABELS[id]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid-3">
          <div className="ds-field">
            <label htmlFor="qb-unit" className="ds-label">
              Ünite
            </label>
            <select
              id="qb-unit"
              className="ds-select"
              value={unitFilter}
              onChange={(e) => {
                setUnitFilter(e.target.value);
                setTopicFilter('all');
              }}
            >
              <option value="all">Tüm Üniteler ({availableUnits.length})</option>
              {availableUnits.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.title}
                </option>
              ))}
            </select>
          </div>

          <div className="ds-field">
            <label htmlFor="qb-topic" className="ds-label">
              Konu
            </label>
            <select
              id="qb-topic"
              className="ds-select"
              value={topicFilter}
              onChange={(e) => setTopicFilter(e.target.value)}
            >
              <option value="all">Tüm Konular ({availableTopics.length})</option>
              {availableTopics.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.title}
                </option>
              ))}
            </select>
          </div>

          <div className="ds-field">
            <div className="cluster-between">
              <label htmlFor="qb-count" className="ds-label">
                İstenen Soru Sayısı
              </label>
              <span className="text-xs text-muted tabular-nums">
                {requestedCount === 0 ? 'Tümü' : `${requestedCount} soru`}
              </span>
            </div>
            <div className="cluster-sm">
              <input
                id="qb-count"
                type="number"
                className="ds-input tabular-nums"
                style={{ width: '5.5rem' }}
                min={0}
                max={50}
                value={requestedCount}
                onChange={(e) => {
                  const val = Number.parseInt(e.target.value, 10);
                  setRequestedCount(
                    Number.isFinite(val) ? Math.max(0, Math.min(50, val)) : 0,
                  );
                }}
              />
              {([0, 5, 10, 20] as const).map((preset) => (
                <button
                  key={preset}
                  type="button"
                  className={
                    requestedCount === preset
                      ? 'ds-unit-pill is-active'
                      : 'ds-unit-pill'
                  }
                  onClick={() => setRequestedCount(preset)}
                >
                  {preset === 0 ? 'Tümü' : preset}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="cluster-between">
          <div className="ds-field">
            <span className="ds-label">Zorluk Kademesi</span>
            <div
              className="ds-segmented"
              role="group"
              aria-label="Zorluk kademesi filtresi"
              style={{ flexWrap: 'wrap' }}
            >
              {(
                [
                  ['all', 'Tümü'],
                  ['kazanim', 'Kazanım'],
                  ['standart', 'Standart'],
                  ['yeni_nesil', 'Yeni Nesil'],
                  ['derece', 'Derece'],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  className="ds-segmented-btn"
                  aria-pressed={difficultyFilter === value}
                  onClick={() => setDifficultyFilter(value)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="ds-field">
            <span className="ds-label">Soru Havuzu</span>
            <div className="cluster-sm">
              <div
                className="ds-segmented"
                role="group"
                aria-label="Soru havuzu kaynağı"
                style={{ flexWrap: 'wrap' }}
              >
                {(
                  [
                    ['all', 'Tümü'],
                    ['core', 'Sabit'],
                    ['parametric', 'Parametrik İkiz'],
                    ['community', 'Topluluk'],
                  ] as const
                ).map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    className="ds-segmented-btn"
                    aria-pressed={poolFilter === value}
                    onClick={() => setPoolFilter(value)}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {poolFilter === 'parametric' || poolFilter === 'all' ? (
                <Button
                  size="sm"
                  variant="ghost"
                  leftIcon={<IconRefresh size={15} />}
                  onClick={() => {
                    setParametricSeed((prev) => prev + 37);
                    setTwinOverride(null);
                  }}
                >
                  Yenile
                </Button>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {/* Main Question Stage */}
      {isLoading ? (
        <div className="ds-panel" role="status" aria-live="polite">
          <div className="cluster-sm">
            <span className="ds-spinner" aria-hidden="true" />
            <span className="text-sm text-muted">
              {grade}. sınıf soru havuzu yükleniyor...
            </span>
          </div>
        </div>
      ) : !activeQuestion ? (
        <EmptyState
          title="Bu filtrelerle eşleşen soru bulunamadı"
          description={
            poolFilter === 'community'
              ? 'Henüz bu sınıfta yerel topluluk sorusu eklemedin. Topluluk Atölyesinden kendi özgün sorunuzu oluşturabilirsiniz.'
              : 'Farklı bir ders, zorluk kademesi veya havuz kaynağı seçerek çalışmaya devam edebilirsiniz.'
          }
          action={
            <Button
              variant="primary"
              onClick={() => {
                setSubjectFilter('all');
                setDifficultyFilter('all');
                setPoolFilter('all');
              }}
            >
              Filtreleri Sıfırla
            </Button>
          }
          secondaryAction={
            poolFilter === 'community' ? (
              <Link to="/topluluk" className="ds-btn ds-btn--secondary">
                Topluluk Atölyesine Git
              </Link>
            ) : undefined
          }
        />
      ) : (
        <Card
          as="section"
          variant="elevated"
          padding="lg"
          aria-label={`Soru ${currentIndex + 1}`}
          header={
            <div className="cluster-between" style={{ width: '100%' }}>
              <div className="cluster-sm">
                <Badge tone="neutral" className="tabular-nums">
                  Soru {currentIndex + 1} / {filteredQuestions.length}
                </Badge>
                <Badge tone={DIFFICULTY_TONES[activeQuestion.difficulty]}>
                  {DIFFICULTY_LABELS[activeQuestion.difficulty]}
                </Badge>
                <span className="ds-course-code">
                  {activeQuestion.kazanimCode}
                </span>
                <Badge tone="neutral">
                  {SUBJECT_LABELS[activeQuestion.subjectId]}
                </Badge>
                <Badge
                  tone={
                    activeQuestion.source === 'parametric' ? 'accent' : 'neutral'
                  }
                  icon={
                    activeQuestion.source === 'parametric' ? (
                      <IconLayers size={13} />
                    ) : undefined
                  }
                >
                  {twinOverride
                    ? `Parametrik İkiz #${twinOverride.twinCount}`
                    : SOURCE_LABELS[activeQuestion.source ?? 'core']}
                </Badge>
              </div>

              <div className="cluster-sm">
                <Badge
                  tone={elapsedMs > 150_000 ? 'warn' : 'neutral'}
                  icon={<IconClock size={13} />}
                  className="tabular-nums"
                  aria-label={`Geçen süre ${formatElapsed(elapsedMs)}`}
                >
                  {formatElapsed(elapsedMs)}
                </Badge>
                {switchCount > 0 ? (
                  <Badge tone="warn" className="tabular-nums">
                    Şık Değişimi: {switchCount}
                  </Badge>
                ) : null}
              </div>
            </div>
          }
          footer={
            <div className="cluster-between" style={{ width: '100%' }}>
              <div className="cluster-sm">
                <Button
                  variant="secondary"
                  size="sm"
                  leftIcon={<IconArrowLeft size={15} />}
                  disabled={currentIndex <= 0}
                  onClick={() => goToIndex(currentIndex - 1)}
                >
                  Önceki
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  rightIcon={<IconArrowRight size={15} />}
                  disabled={currentIndex >= filteredQuestions.length - 1}
                  onClick={() => goToIndex(currentIndex + 1)}
                >
                  Sonraki
                </Button>
              </div>

              <div className="cluster-sm">
                {matchingTemplate ? (
                  <Button
                    variant="soft"
                    size="sm"
                    leftIcon={<IconRotateCw size={15} />}
                    onClick={handleGenerateTwin}
                  >
                    İkiz Soru Üret
                  </Button>
                ) : null}
                {twinOverride ? (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setTwinOverride(null)}
                  >
                    Orijinal Soruya Dön
                  </Button>
                ) : null}
              </div>
            </div>
          }
        >
          <div className="stack">
            {activeQuestion.svgDiagram ? (
              <SvgStage
                svg={activeQuestion.svgDiagram}
                title="Soru Diyagramı"
                maxHeight={280}
              />
            ) : null}

            <p
              className="reading-surface"
              style={{ fontWeight: 'var(--weight-medium)' }}
            >
              {activeQuestion.stem}
            </p>

            {/* Upgraded ds-option-btn + ds-option-key */}
            <div
              className="stack-xs"
              role="radiogroup"
              aria-label="Soru seçenekleri"
            >
              {activeQuestion.options.map((opt) => {
                const isSelected = selectedKey === opt.key;
                const isCorrectOpt = opt.key === activeQuestion.correctKey;

                let dataState: 'selected' | 'correct' | 'wrong' | undefined;
                if (submittedAttempt) {
                  if (isCorrectOpt) dataState = 'correct';
                  else if (isSelected && !isCorrectOpt) dataState = 'wrong';
                } else if (isSelected) {
                  dataState = 'selected';
                }

                return (
                  <button
                    key={opt.key}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    disabled={Boolean(submittedAttempt)}
                    data-state={dataState}
                    onClick={() => handleSelectOption(opt.key)}
                    className="ds-option-btn"
                  >
                    <span className="ds-option-key" aria-hidden="true">
                      {opt.key}
                    </span>
                    <span className="stack-xs min-w-0" style={{ flex: 1 }}>
                      <span>{opt.text}</span>
                      {opt.svg ? (
                        <SvgStage svg={opt.svg} framed={false} maxHeight={120} />
                      ) : null}
                    </span>
                    {submittedAttempt && isCorrectOpt ? (
                      <Badge tone="success" icon={<IconCheck size={13} />}>
                        Doğru
                      </Badge>
                    ) : null}
                    {submittedAttempt && isSelected && !isCorrectOpt ? (
                      <Badge tone="danger" icon={<IconX size={13} />}>
                        Seçimin
                      </Badge>
                    ) : null}
                  </button>
                );
              })}
            </div>

            {/* Hint Disclosure */}
            {activeQuestion.hint ? (
              <div className="stack-xs">
                <div>
                  <Button
                    variant="ghost"
                    size="sm"
                    leftIcon={<IconInfo size={15} />}
                    aria-expanded={showHint}
                    onClick={() => setShowHint((prev) => !prev)}
                  >
                    {showHint ? 'İpucunu Gizle' : 'İpucunu Göster'}
                  </Button>
                </div>
                {showHint ? (
                  <div className="ds-callout">
                    <IconInfo size={16} />
                    <div>
                      <strong>İpucu:</strong> {activeQuestion.hint}
                    </div>
                  </div>
                ) : null}
              </div>
            ) : null}

            {/* Action Bar before submitting */}
            {!submittedAttempt ? (
              <div className="cluster-between">
                <div className="cluster-sm">
                  <Button
                    variant="primary"
                    leftIcon={<IconClipboardCheck size={16} />}
                    disabled={selectedKey === null}
                    onClick={() => void handleSubmit(false)}
                  >
                    Yanıtı Kontrol Et
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => void handleSubmit(true)}
                  >
                    Boş Bırak ve Çözümü Gör
                  </Button>
                </div>
                <span className="text-xs text-muted">
                  <kbd className="ds-kbd">A</kbd>–
                  <kbd className="ds-kbd">E</kbd> şık ·{' '}
                  <kbd className="ds-kbd">Enter</kbd> kontrol ·{' '}
                  <kbd className="ds-kbd">←</kbd>{' '}
                  <kbd className="ds-kbd">→</kbd> gezin
                </span>
              </div>
            ) : null}

            {/* Post-Answer Feedback & Editorial Ledger Solution Steps */}
            {submittedAttempt ? (
              <div className="stack" role="status" aria-live="polite">
                <div
                  className={
                    submittedAttempt.isCorrect
                      ? 'ds-callout ds-callout--success'
                      : submittedAttempt.isBlank
                        ? 'ds-callout ds-callout--warn'
                        : 'ds-callout ds-callout--danger'
                  }
                >
                  {submittedAttempt.isCorrect ? (
                    <IconCheck size={18} />
                  ) : (
                    <IconX size={18} />
                  )}
                  <div className="stack-xs" style={{ flex: 1 }}>
                    <div className="cluster-between">
                      <strong>
                        {submittedAttempt.isCorrect
                          ? 'Doğru yanıt! Konuyu sağlam kavradın.'
                          : submittedAttempt.isBlank
                            ? `Boş bırakıldı. Doğru cevap: ${activeQuestion.correctKey}`
                            : `Yanlış yanıt (${submittedAttempt.selectedKey}). Doğru cevap: ${activeQuestion.correctKey}`}
                      </strong>
                      <span className="text-xs tabular-nums">
                        Süre: {formatElapsed(submittedAttempt.timeMs)}
                      </span>
                    </div>
                    {addedToErrorBox ? (
                      <div className="cluster-sm">
                        <span className="text-xs">
                          Bu soru FSRS tekrar kuyruğu için Hata Kutusuna eklendi.
                        </span>
                        <Link to="/hata-kutusu" className="text-xs">
                          Hata Kutusunu Aç
                        </Link>
                      </div>
                    ) : null}
                  </div>
                </div>

                <div className="stack-xs">
                  <h2 style={{ fontSize: 'var(--text-base)' }}>
                    Adım Adım Çözüm
                  </h2>
                  <div className="ds-ledger">
                    {activeQuestion.solutionSteps.map((step, idx) => (
                      <div key={idx} className="ds-ledger-row">
                        <div
                          className="cluster-sm min-w-0"
                          style={{ alignItems: 'flex-start', flex: 1 }}
                        >
                          <span className="ds-course-code">{idx + 1}</span>
                          <span className="reading-surface text-sm">
                            {step}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="cluster-sm">
                  {currentIndex < filteredQuestions.length - 1 ? (
                    <Button
                      variant="primary"
                      rightIcon={<IconArrowRight size={16} />}
                      onClick={() => goToIndex(currentIndex + 1)}
                    >
                      Sıradaki Soruya Geç
                    </Button>
                  ) : null}
                  {matchingTemplate ? (
                    <Button
                      variant="soft"
                      leftIcon={<IconRotateCw size={16} />}
                      onClick={handleGenerateTwin}
                    >
                      Benzer Sayılarla İkiz Soru Üret
                    </Button>
                  ) : null}
                </div>
              </div>
            ) : null}
          </div>
        </Card>
      )}

      {/* Quick Question Number Strip */}
      {filteredQuestions.length > 1 ? (
        <section className="ds-panel stack-sm" aria-label="Soru dizini">
          <div className="cluster-between">
            <strong className="text-sm">Soru Dizini</strong>
            <span className="text-xs text-muted">
              Çözmek istediğin soruya doğrudan atla
            </span>
          </div>
          <div className="ds-unit-pills">
            {filteredQuestions.slice(0, 60).map((q, idx) => (
              <button
                key={q.id}
                type="button"
                className={
                  idx === currentIndex
                    ? 'ds-unit-pill is-active'
                    : 'ds-unit-pill'
                }
                aria-current={idx === currentIndex ? 'true' : undefined}
                onClick={() => goToIndex(idx)}
              >
                {idx + 1}
              </button>
            ))}
            {filteredQuestions.length > 60 ? (
              <span className="text-xs text-muted" style={{ paddingInline: 6 }}>
                +{filteredQuestions.length - 60} soru daha
              </span>
            ) : null}
          </div>
        </section>
      ) : null}
    </article>
  );
}

export default QuestionBankPage;
