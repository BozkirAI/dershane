import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  IconArchive,
  IconArrowRight,
  IconCheck,
  IconClock,
  IconFlame,
  IconPlay,
  IconRotateCw,
  IconTrophy,
  IconX,
  IconZap,
  SvgStage,
} from '../components/ui';
import { getAudioTrackById } from '../data/audioCatalog';
import { loadGradeCurriculum } from '../data/curriculum/loader';
import { recordMistake } from '../engines/errorBox';
import { createSeededRng, seededShuffle } from '../engines/examGenerator';
import { generateParametricSet } from '../engines/parametric';
import { useStorage } from '../hooks';
import { GRADE_SUBJECT_IDS, SUBJECT_LABELS, usePageSeo } from '../seo';
import type { Grade, OptionKey, Question, SubjectId } from '../types';

const SPRINT_DURATION_SECONDS = 60;
const OPTION_KEYS: readonly OptionKey[] = ['A', 'B', 'C', 'D', 'E'] as const;

type SprintPhase = 'setup' | 'running' | 'summary';

interface SprintFeedback {
  selectedKey: OptionKey;
  correctKey: OptionKey;
  isCorrect: boolean;
  pointsDelta: number;
}

interface SprintMiss {
  question: Question;
  selectedKey: OptionKey;
}

function playSprintSfx(
  trackId: 'correct-ding' | 'wrong-thud' | 'bell-end',
  muted: boolean,
): void {
  if (muted || typeof Audio === 'undefined') return;
  const track = getAudioTrackById(trackId);
  if (!track) return;
  try {
    const audio = new Audio(track.src);
    audio.volume = track.defaultVolume * 0.7;
    void audio.play().catch(() => {});
  } catch {
    // ignore
  }
}

function formatDateShort(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('tr-TR', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

export function SprintPage() {
  const meta = usePageSeo('/sprint');
  const { preferences, recordSprintResult, recordDailyActivity } = useStorage();

  const [grade, setGrade] = useState<Grade>(preferences.selectedGrade);
  const [subjectId, setSubjectId] = useState<SubjectId | 'all'>('all');
  const [phase, setPhase] = useState<SprintPhase>('setup');
  const [isLoadingDeck, setIsLoadingDeck] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [deck, setDeck] = useState<Question[]>([]);
  const [deckIndex, setDeckIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(SPRINT_DURATION_SECONDS);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [skippedCount, setSkippedCount] = useState(0);
  const [feedback, setFeedback] = useState<SprintFeedback | null>(null);
  const [missedItems, setMissedItems] = useState<SprintMiss[]>([]);
  const [isNewPersonalBest, setIsNewPersonalBest] = useState(false);

  const advanceTimeoutRef = useRef<number | null>(null);
  const finishedRef = useRef(false);
  const latestRunRef = useRef({
    score: 0,
    bestCombo: 0,
    answered: 0,
    grade,
  });

  useEffect(() => {
    latestRunRef.current = {
      score,
      bestCombo,
      answered: correctCount + wrongCount,
      grade,
    };
  }, [score, bestCombo, correctCount, wrongCount, grade]);

  useEffect(() => {
    if (subjectId !== 'all' && !GRADE_SUBJECT_IDS[grade].includes(subjectId)) {
      setSubjectId('all');
    }
  }, [grade, subjectId]);

  const clearAdvanceTimer = useCallback(() => {
    if (advanceTimeoutRef.current !== null) {
      window.clearTimeout(advanceTimeoutRef.current);
      advanceTimeoutRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearAdvanceTimer();
    };
  }, [clearAdvanceTimer]);

  const finishRun = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    clearAdvanceTimer();
    setFeedback(null);

    const run = latestRunRef.current;
    const prevBest = preferences.sprintBestScore;
    setIsNewPersonalBest(run.score > prevBest && run.score > 0);

    playSprintSfx('bell-end', preferences.audioMuted);

    recordSprintResult({
      id: `sprint_${Date.now()}`,
      dateISO: new Date().toISOString(),
      grade: run.grade,
      score: run.score,
      bestCombo: run.bestCombo,
      answered: run.answered,
    });

    if (run.answered > 0) {
      recordDailyActivity(run.answered);
    }

    setPhase('summary');
  }, [
    clearAdvanceTimer,
    preferences.sprintBestScore,
    preferences.audioMuted,
    recordSprintResult,
    recordDailyActivity,
  ]);

  useEffect(() => {
    if (phase !== 'running') return;
    const intervalId = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          finishRun();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [phase, finishRun]);

  const buildMixedDeck = useCallback(
    async (targetGrade: Grade, targetSubject: SubjectId | 'all') => {
      const subjects = await loadGradeCurriculum(targetGrade);
      const staticQuestions: Question[] = [];
      for (const subj of subjects) {
        if (targetSubject !== 'all' && subj.id !== targetSubject) continue;
        staticQuestions.push(...subj.questions);
      }

      const seed = Date.now() & 0x7fffffff;
      const parametricQuestions = generateParametricSet({
        grade: targetGrade,
        subjectId: targetSubject === 'all' ? undefined : targetSubject,
        count: 18,
        seed,
      });

      const rng = createSeededRng(seed);
      return seededShuffle([...staticQuestions, ...parametricQuestions], rng);
    },
    [],
  );

  const startSprint = useCallback(async () => {
    setIsLoadingDeck(true);
    setLoadError(null);
    clearAdvanceTimer();
    try {
      const mixed = await buildMixedDeck(grade, subjectId);
      if (mixed.length === 0) {
        setLoadError(
          'Seçili sınıf ve ders için soru bulunamadı. Farklı bir ders seçerek tekrar dene.',
        );
        return;
      }

      finishedRef.current = false;
      setDeck(mixed);
      setDeckIndex(0);
      setSecondsLeft(SPRINT_DURATION_SECONDS);
      setScore(0);
      setCombo(0);
      setBestCombo(0);
      setCorrectCount(0);
      setWrongCount(0);
      setSkippedCount(0);
      setFeedback(null);
      setMissedItems([]);
      setIsNewPersonalBest(false);
      setPhase('running');
    } catch {
      setLoadError('Soru destesi hazırlanırken bir sorun oluştu.');
    } finally {
      setIsLoadingDeck(false);
    }
  }, [grade, subjectId, buildMixedDeck, clearAdvanceTimer]);

  const advanceToNextQuestion = useCallback(() => {
    setFeedback(null);
    setDeckIndex((prev) => {
      const next = prev + 1;
      if (next >= deck.length) {
        const fresh = generateParametricSet({
          grade,
          subjectId: subjectId === 'all' ? undefined : subjectId,
          count: 12,
          seed: (Date.now() + next * 97) & 0x7fffffff,
        });
        if (fresh.length > 0) {
          setDeck((cur) => [...cur, ...fresh]);
          return next;
        }
        return 0;
      }
      return next;
    });
  }, [deck.length, grade, subjectId]);

  const currentQuestion: Question | null =
    phase === 'running' ? (deck[deckIndex] ?? null) : null;

  const handleAnswer = useCallback(
    (optionKey: OptionKey) => {
      if (phase !== 'running' || !currentQuestion || feedback) return;
      const isCorrect = optionKey === currentQuestion.correctKey;

      let pointsDelta = 0;
      if (isCorrect) {
        const nextCombo = combo + 1;
        pointsDelta = 10 + Math.min(nextCombo, 10) * 2;
        setCombo(nextCombo);
        setBestCombo((b) => Math.max(b, nextCombo));
        setScore((s) => s + pointsDelta);
        setCorrectCount((c) => c + 1);
        playSprintSfx('correct-ding', preferences.audioMuted);
      } else {
        setCombo(0);
        setWrongCount((w) => w + 1);
        setMissedItems((prev) => [
          ...prev,
          { question: currentQuestion, selectedKey: optionKey },
        ]);
        void recordMistake(currentQuestion, optionKey).catch(() => {});
        playSprintSfx('wrong-thud', preferences.audioMuted);
      }

      setFeedback({
        selectedKey: optionKey,
        correctKey: currentQuestion.correctKey,
        isCorrect,
        pointsDelta,
      });

      const delayMs =
        preferences.animationMode === 'none' ||
        preferences.accessibility.reducedMotion
          ? 120
          : 250;

      advanceTimeoutRef.current = window.setTimeout(() => {
        advanceTimeoutRef.current = null;
        if (!finishedRef.current) {
          advanceToNextQuestion();
        }
      }, delayMs);
    },
    [
      phase,
      currentQuestion,
      feedback,
      combo,
      preferences.audioMuted,
      preferences.animationMode,
      preferences.accessibility.reducedMotion,
      advanceToNextQuestion,
    ],
  );

  const handleSkip = useCallback(() => {
    if (phase !== 'running' || !currentQuestion || feedback) return;
    setCombo(0);
    setSkippedCount((s) => s + 1);
    advanceToNextQuestion();
  }, [phase, currentQuestion, feedback, advanceToNextQuestion]);

  useEffect(() => {
    if (phase !== 'running') return;
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'SELECT' ||
          target.tagName === 'TEXTAREA')
      ) {
        return;
      }
      if (event.ctrlKey || event.metaKey || event.altKey) return;

      const upper = event.key.toUpperCase();
      if (
        upper === 'A' ||
        upper === 'B' ||
        upper === 'C' ||
        upper === 'D' ||
        upper === 'E'
      ) {
        event.preventDefault();
        handleAnswer(upper);
      } else if (
        event.key === '1' ||
        event.key === '2' ||
        event.key === '3' ||
        event.key === '4' ||
        event.key === '5'
      ) {
        const key = OPTION_KEYS[Number(event.key) - 1];
        if (key) {
          event.preventDefault();
          handleAnswer(key);
        }
      } else if (event.code === 'Space' || event.key === ' ') {
        event.preventDefault();
        handleSkip();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, handleAnswer, handleSkip]);

  const progressPercent = Math.round(
    (secondsLeft / SPRINT_DURATION_SECONDS) * 100,
  );
  const progressToneClass =
    secondsLeft <= 10
      ? 'ds-progress ds-progress--lg ds-progress--danger'
      : secondsLeft <= 20
        ? 'ds-progress ds-progress--lg ds-progress--warn'
        : 'ds-progress ds-progress--lg';

  const recentBestCombo = useMemo(() => {
    let best = 0;
    for (const r of preferences.sprintHistory) {
      if (r.bestCombo > best) best = r.bestCombo;
    }
    return best;
  }, [preferences.sprintHistory]);

  return (
    <article className="stack-lg ds-panel-enter">
      <header className="cluster-between">
        <div className="stack-xs">
          <h1>{meta.h1}</h1>
          <p className="text-muted prose">
            60 saniyede sabit ve parametrik karışık soruları art arda yanıtla,
            kombo serini büyüt ve kendi hız rekorunu kır. Yanlışların otomatik
            Hata Kutusuna eklenir.
          </p>
        </div>
        <div className="cluster-sm">
          <Badge
            tone="accent"
            size="md"
            icon={<IconTrophy size={15} />}
            className="tabular-nums"
          >
            Rekor: {preferences.sprintBestScore} puan
          </Badge>
          {phase === 'running' ? (
            <Button
              size="sm"
              variant="secondary"
              leftIcon={<IconX size={15} />}
              onClick={finishRun}
            >
              Sprinti Bitir
            </Button>
          ) : null}
        </div>
      </header>

      {/* ---------------------- SETUP VIEW ---------------------- */}
      {phase === 'setup' ? (
        <div className="stack-lg">
          <section className="ds-stat-strip" aria-label="Sprint rekor özeti">
            <div className="ds-stat-item">
              <span className="ds-stat-label">En Yüksek Skor</span>
              <span className="ds-stat-value tabular-nums">
                {preferences.sprintBestScore}
              </span>
              <span className="ds-stat-delta">Tüm sınıflar</span>
            </div>
            <div className="ds-stat-item">
              <span className="ds-stat-label">En İyi Kombo</span>
              <span className="ds-stat-value tabular-nums">
                {recentBestCombo}x
              </span>
              <span className="ds-stat-delta">Kesintisiz doğru seri</span>
            </div>
            <div className="ds-stat-item">
              <span className="ds-stat-label">Toplam Sprint</span>
              <span className="ds-stat-value tabular-nums">
                {preferences.sprintHistory.length}
              </span>
              <span className="ds-stat-delta">Son 20 koşu saklanır</span>
            </div>
          </section>

          <section className="ds-panel stack">
            <div className="stack-xs">
              <h2>Hız Sprinti Ayarları</h2>
              <p className="text-sm text-muted">
                Doğru yanıt +10 puan ve kombo bonusu (+2 × kombo) kazandırır.
              </p>
            </div>

            <div className="grid-2">
              <div className="ds-field">
                <span className="ds-label">Sınıf</span>
                <div
                  className="ds-segmented ds-segmented--full"
                  role="group"
                  aria-label="Sprint sınıf seçimi"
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
                <label htmlFor="sprint-subject" className="ds-label">
                  Ders (İsteğe Bağlı)
                </label>
                <select
                  id="sprint-subject"
                  className="ds-select"
                  value={subjectId}
                  onChange={(e) =>
                    setSubjectId(e.target.value as SubjectId | 'all')
                  }
                >
                  <option value="all">Karma (Tüm Dersler)</option>
                  {GRADE_SUBJECT_IDS[grade].map((id) => (
                    <option key={id} value={id}>
                      {SUBJECT_LABELS[id]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {loadError ? (
              <div className="ds-callout ds-callout--danger" role="alert">
                {loadError}
              </div>
            ) : null}

            <div className="cluster-between">
              <Button
                size="lg"
                variant="primary"
                leftIcon={<IconZap size={18} />}
                isLoading={isLoadingDeck}
                onClick={() => void startSprint()}
              >
                60 Saniye Sprinti Başlat
              </Button>
              <span className="text-xs text-muted">
                Klavye: <kbd className="ds-kbd">A</kbd>–
                <kbd className="ds-kbd">E</kbd> veya{' '}
                <kbd className="ds-kbd">1</kbd>–<kbd className="ds-kbd">5</kbd>{' '}
                yanıtla · <kbd className="ds-kbd">Space</kbd> pas geç
              </span>
            </div>
          </section>

          {preferences.sprintHistory.length > 0 ? (
            <section className="ds-panel stack-sm">
              <div className="cluster-between">
                <strong className="text-sm">Son Sprint Koşuların</strong>
                <span className="text-xs text-muted tabular-nums">
                  {preferences.sprintHistory.length} kayıt
                </span>
              </div>
              <div className="ds-ledger">
                {preferences.sprintHistory.slice(0, 8).map((rec) => (
                  <div key={rec.id} className="ds-ledger-row">
                    <div className="cluster-sm">
                      <Badge tone="neutral">{rec.grade}. Sınıf</Badge>
                      <span className="text-xs text-muted">
                        {formatDateShort(rec.dateISO)}
                      </span>
                    </div>
                    <div className="cluster-sm">
                      <Badge
                        tone="warn"
                        icon={<IconFlame size={13} />}
                        className="tabular-nums"
                      >
                        {rec.bestCombo}x
                      </Badge>
                      <span className="text-xs text-muted tabular-nums">
                        {rec.answered} soru
                      </span>
                      <Badge tone="accent" className="tabular-nums">
                        {rec.score} puan
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ) : null}
        </div>
      ) : null}

      {/* ---------------------- ACTIVE RUN VIEW ---------------------- */}
      {phase === 'running' && currentQuestion ? (
        <div className="stack">
          {/* High-Contrast Live Sprint HUD */}
          <section className="ds-panel stack-sm" aria-label="Canlı sprint göstergesi">
            <div className="cluster-between">
              <div className="cluster">
                <div className="cluster-sm">
                  <IconClock size={22} />
                  <span
                    className="tabular-nums"
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 'clamp(1.75rem, 1.4rem + 1.2vw, 2.35rem)',
                      fontWeight: 700,
                      lineHeight: 1,
                      color:
                        secondsLeft <= 10
                          ? 'var(--danger)'
                          : secondsLeft <= 20
                            ? 'var(--warn)'
                            : 'var(--text)',
                    }}
                    aria-label={`Kalan süre ${secondsLeft} saniye`}
                  >
                    {String(secondsLeft).padStart(2, '0')}s
                  </span>
                </div>

                <Badge
                  tone={combo >= 3 ? 'warn' : 'neutral'}
                  size="md"
                  icon={<IconFlame size={15} />}
                  className="tabular-nums"
                >
                  Kombo {combo}x (En iyi: {bestCombo}x)
                </Badge>
              </div>

              <div className="cluster-sm">
                <Badge tone="accent" size="md" className="tabular-nums">
                  Skor: {score}
                </Badge>
                <Badge tone="success" className="tabular-nums">
                  {correctCount}D
                </Badge>
                <Badge tone="danger" className="tabular-nums">
                  {wrongCount}Y
                </Badge>
              </div>
            </div>

            <div
              className={progressToneClass}
              role="progressbar"
              aria-label="Sprint kalan süre"
              aria-valuenow={secondsLeft}
              aria-valuemin={0}
              aria-valuemax={SPRINT_DURATION_SECONDS}
            >
              <div className="ds-progress-track">
                <div
                  className="ds-progress-fill"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </section>

          {/* Active Rapid-Fire Question Card */}
          <Card
            variant="elevated"
            padding="lg"
            header={
              <div className="cluster-between" style={{ width: '100%' }}>
                <div className="cluster-sm">
                  <Badge tone="neutral">
                    {SUBJECT_LABELS[currentQuestion.subjectId]}
                  </Badge>
                  <span className="ds-course-code">
                    {currentQuestion.kazanimCode}
                  </span>
                  {currentQuestion.source === 'parametric' ? (
                    <Badge tone="accent">Parametrik</Badge>
                  ) : null}
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  rightIcon={<IconArrowRight size={14} />}
                  onClick={handleSkip}
                >
                  Pas Geç (<kbd className="ds-kbd">Space</kbd>)
                </Button>
              </div>
            }
          >
            <div className="stack">
              {currentQuestion.svgDiagram ? (
                <SvgStage svg={currentQuestion.svgDiagram} maxHeight={180} />
              ) : null}

              <p
                className="reading-surface"
                style={{ fontWeight: 'var(--weight-medium)' }}
              >
                {currentQuestion.stem}
              </p>

              <div
                className="stack-xs"
                role="group"
                aria-label="Hızlı sprint seçenekleri"
              >
                {currentQuestion.options.map((opt) => {
                  const isSelected = feedback?.selectedKey === opt.key;
                  const isCorrect = opt.key === currentQuestion.correctKey;

                  let dataState: 'correct' | 'wrong' | undefined;
                  if (feedback) {
                    if (isCorrect) dataState = 'correct';
                    else if (isSelected && !isCorrect) dataState = 'wrong';
                  }

                  return (
                    <button
                      key={opt.key}
                      type="button"
                      disabled={Boolean(feedback)}
                      data-state={dataState}
                      onClick={() => handleAnswer(opt.key)}
                      className="ds-option-btn"
                    >
                      <span className="ds-option-key" aria-hidden="true">
                        {opt.key}
                      </span>
                      <span style={{ flex: 1 }}>{opt.text}</span>
                    </button>
                  );
                })}
              </div>

              {feedback ? (
                <div
                  className={
                    feedback.isCorrect
                      ? 'ds-callout ds-callout--success'
                      : 'ds-callout ds-callout--danger'
                  }
                  role="status"
                  aria-live="polite"
                >
                  {feedback.isCorrect ? (
                    <IconCheck size={16} />
                  ) : (
                    <IconX size={16} />
                  )}
                  <span>
                    {feedback.isCorrect
                      ? `Doğru! +${feedback.pointsDelta} puan`
                      : `Yanlış! Doğru şık: ${feedback.correctKey}`}
                  </span>
                </div>
              ) : null}
            </div>
          </Card>
        </div>
      ) : null}

      {/* ---------------------- SUMMARY VIEW ---------------------- */}
      {phase === 'summary' ? (
        <div className="stack-lg">
          <Card
            variant="elevated"
            padding="lg"
            title="60 Saniye Sprint Tamamlandı"
            subtitle={`${grade}. Sınıf · ${
              subjectId === 'all' ? 'Karma Dersler' : SUBJECT_LABELS[subjectId]
            }`}
            actions={
              isNewPersonalBest ? (
                <Badge tone="success" size="md" icon={<IconTrophy size={14} />}>
                  Yeni Kişisel Rekor!
                </Badge>
              ) : undefined
            }
            footer={
              <div className="cluster-sm">
                <Button
                  variant="primary"
                  leftIcon={<IconPlay size={16} />}
                  onClick={() => void startSprint()}
                >
                  Tekrar Oyna (60 sn)
                </Button>
                <Button
                  variant="secondary"
                  leftIcon={<IconRotateCw size={15} />}
                  onClick={() => setPhase('setup')}
                >
                  Sınıf / Ders Değiştir
                </Button>
                {missedItems.length > 0 ? (
                  <Link
                    to="/hata-kutusu"
                    className="ds-btn ds-btn--soft ds-btn--sm"
                  >
                    <IconArchive size={15} />
                    <span>Hata Kutusuna Git ({missedItems.length})</span>
                  </Link>
                ) : null}
              </div>
            }
          >
            <div className="ds-stat-strip">
              <div className="ds-stat-item">
                <span className="ds-stat-label">Toplam Skor</span>
                <span className="ds-stat-value tabular-nums">{score}</span>
                <span className="ds-stat-delta tabular-nums">
                  Rekorun: {preferences.sprintBestScore}
                </span>
              </div>
              <div className="ds-stat-item">
                <span className="ds-stat-label">En İyi Kombo</span>
                <span className="ds-stat-value tabular-nums">
                  {bestCombo}x
                </span>
                <span className="ds-stat-delta">Arka arkaya doğru</span>
              </div>
              <div className="ds-stat-item">
                <span className="ds-stat-label">Doğru / Yanlış / Pas</span>
                <span className="ds-stat-value tabular-nums">
                  {correctCount} / {wrongCount} / {skippedCount}
                </span>
                <span className="ds-stat-delta tabular-nums">
                  Doğruluk %
                  {correctCount + wrongCount > 0
                    ? Math.round(
                        (correctCount / (correctCount + wrongCount)) * 100,
                      )
                    : 0}
                </span>
              </div>
            </div>
          </Card>

          {missedItems.length > 0 ? (
            <section className="ds-panel stack-sm">
              <div className="cluster-between">
                <strong className="text-sm">
                  Kaçırdığın Sorular ({missedItems.length})
                </strong>
                <span className="text-xs text-muted">
                  Otomatik Hata Kutusuna eklendi
                </span>
              </div>
              <div className="ds-ledger">
                {missedItems.map((item, idx) => (
                  <div
                    key={`${item.question.id}-${idx}`}
                    className="ds-ledger-row"
                    style={{ flexDirection: 'column', alignItems: 'stretch' }}
                  >
                    <div className="cluster-sm">
                      <Badge tone="neutral">
                        {SUBJECT_LABELS[item.question.subjectId]}
                      </Badge>
                      <span className="ds-course-code">
                        {item.question.kazanimCode}
                      </span>
                      <Badge tone="danger" icon={<IconX size={13} />}>
                        Seçimin: {item.selectedKey}
                      </Badge>
                      <Badge tone="success" icon={<IconCheck size={13} />}>
                        Doğru: {item.question.correctKey}
                      </Badge>
                    </div>
                    <p className="text-sm">{item.question.stem}</p>
                  </div>
                ))}
              </div>
            </section>
          ) : correctCount === 0 && wrongCount === 0 ? (
            <EmptyState
              compact
              title="Henüz yanıt işaretlemedin"
              description="Tekrar Oyna düğmesiyle yeni bir 60 saniyelik sprint başlatıp klavyeden A–E tuşlarıyla hız kazanabilirsin."
            />
          ) : null}
        </div>
      ) : null}
    </article>
  );
}

export default SprintPage;
