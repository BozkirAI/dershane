import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Badge,
  Button,
  EmptyState,
  IconArchive,
  IconArrowLeft,
  IconArrowRight,
  IconCheck,
  IconInfo,
  IconLayers,
  IconRotateCw,
  SvgStage,
} from '../components/ui';
import { getAudioTrackById } from '../data/audioCatalog';
import { loadGradeCurriculum } from '../data/curriculum/loader';
import { previewSchedule } from '../engines/fsrs';
import { useFlashcards, useStorage } from '../hooks';
import {
  GRADE_SUBJECT_IDS,
  parseGradeParam,
  slugToSubjectId,
  SUBJECT_LABELS,
  usePageSeo,
} from '../seo';
import type {
  Flashcard,
  FSRSCardState,
  FSRSRating,
  Grade,
  SubjectCurriculum,
  SubjectId,
} from '../types';

const RATING_BUTTONS: ReadonlyArray<{
  rating: FSRSRating;
  keyCap: string;
  label: string;
  variant: 'danger' | 'secondary' | 'soft' | 'primary';
}> = [
  { rating: 1, keyCap: '1', label: 'Tekrar', variant: 'danger' },
  { rating: 2, keyCap: '2', label: 'Zor', variant: 'secondary' },
  { rating: 3, keyCap: '3', label: 'İyi', variant: 'soft' },
  { rating: 4, keyCap: '4', label: 'Kolay', variant: 'primary' },
];

function formatIntervalPreview(next: FSRSCardState, nowMs: number): string {
  if (next.scheduledDays >= 1) {
    return `${next.scheduledDays} gün`;
  }
  const mins = Math.max(1, Math.round((Date.parse(next.due) - nowMs) / 60_000));
  if (mins < 60) {
    return `${mins} dk`;
  }
  const hrs = Math.max(1, Math.round(mins / 60));
  return `${hrs} sa`;
}

function playCardSfx(rating: FSRSRating, muted: boolean): void {
  if (muted || typeof Audio === 'undefined') return;
  const track = getAudioTrackById(rating >= 3 ? 'correct-ding' : 'wrong-thud');
  if (!track) return;
  try {
    const audio = new Audio(track.src);
    audio.volume = track.defaultVolume * 0.7;
    void audio.play().catch(() => {});
  } catch {
    // ignore
  }
}

export function FlashcardsPage() {
  const meta = usePageSeo('/flashkartlar');
  const [searchParams] = useSearchParams();
  const { preferences, recordDailyActivity } = useStorage();

  const initialGrade: Grade =
    parseGradeParam(searchParams.get('grade') ?? undefined) ??
    preferences.selectedGrade;
  const initialSubject: SubjectId | 'all' =
    slugToSubjectId(searchParams.get('subject') ?? undefined) ?? 'all';

  const [grade, setGrade] = useState<Grade>(initialGrade);
  const [subjectId, setSubjectId] = useState<SubjectId | 'all'>(initialSubject);
  const [unitId, setUnitId] = useState<string>('all');

  const [curriculum, setCurriculum] = useState<SubjectCurriculum[]>([]);
  const [loadingCurriculum, setLoadingCurriculum] = useState(true);

  const [queueOffset, setQueueOffset] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [reviewedCount, setReviewedCount] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoadingCurriculum(true);
    loadGradeCurriculum(grade)
      .then((subjects) => {
        if (!cancelled) setCurriculum(subjects);
      })
      .catch(() => {
        if (!cancelled) setCurriculum([]);
      })
      .finally(() => {
        if (!cancelled) setLoadingCurriculum(false);
      });
    return () => {
      cancelled = true;
    };
  }, [grade]);

  useEffect(() => {
    if (subjectId !== 'all' && !GRADE_SUBJECT_IDS[grade].includes(subjectId)) {
      setSubjectId('all');
      setUnitId('all');
    }
  }, [grade, subjectId]);

  useEffect(() => {
    setUnitId('all');
    setQueueOffset(0);
    setIsFlipped(false);
    setShowHint(false);
  }, [grade, subjectId]);

  useEffect(() => {
    setQueueOffset(0);
    setIsFlipped(false);
    setShowHint(false);
  }, [unitId]);

  const availableUnits = useMemo(() => {
    if (subjectId === 'all') return [];
    const subj = curriculum.find((s) => s.id === subjectId);
    return subj ? subj.units : [];
  }, [curriculum, subjectId]);

  const allGradeCards = useMemo<Flashcard[]>(() => {
    const out: Flashcard[] = [];
    for (const subj of curriculum) {
      out.push(...subj.flashcards);
    }
    return out;
  }, [curriculum]);

  const unitTitleMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const subj of curriculum) {
      for (const unit of subj.units) {
        map.set(unit.id, unit.title);
      }
    }
    return map;
  }, [curriculum]);

  const flashcardFilter = useMemo(
    () => ({
      grade,
      subjectId: subjectId === 'all' ? undefined : subjectId,
      unitId: unitId === 'all' ? undefined : unitId,
    }),
    [grade, subjectId, unitId],
  );

  const { queue, stats, isLoading, submitReview } = useFlashcards(
    allGradeCards,
    {
      filter: flashcardFilter,
      newCardLimit: 30,
      reviewLimit: 100,
    },
  );

  const safeOffset =
    queue.length > 0 ? Math.min(queueOffset, queue.length - 1) : 0;
  const activeItem = queue[safeOffset] ?? null;

  useEffect(() => {
    setIsFlipped(false);
    setShowHint(false);
  }, [activeItem?.card.id]);

  const schedulePreview = useMemo(() => {
    if (!activeItem) return null;
    const now = new Date();
    return {
      nowMs: now.getTime(),
      map: previewSchedule(activeItem.state, now),
    };
  }, [activeItem]);

  const handleRate = useCallback(
    async (rating: FSRSRating) => {
      if (!activeItem || isSubmitting) return;
      setIsSubmitting(true);
      try {
        playCardSfx(rating, preferences.audioMuted);
        await submitReview(activeItem.card.id, rating);
        recordDailyActivity(1);
        setReviewedCount((c) => c + 1);
        setIsFlipped(false);
        setShowHint(false);
        setQueueOffset((prev) =>
          queue.length <= 1 ? 0 : Math.min(prev, Math.max(0, queue.length - 2)),
        );
      } finally {
        setIsSubmitting(false);
      }
    },
    [
      activeItem,
      isSubmitting,
      preferences.audioMuted,
      submitReview,
      recordDailyActivity,
      queue.length,
    ],
  );

  const handleNavigate = useCallback(
    (delta: -1 | 1) => {
      if (queue.length <= 1) return;
      setIsFlipped(false);
      setShowHint(false);
      setQueueOffset((prev) => (prev + delta + queue.length) % queue.length);
    },
    [queue.length],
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

      if (event.code === 'Space' || event.key === ' ') {
        if (!activeItem) return;
        event.preventDefault();
        setIsFlipped((prev) => !prev);
      } else if (
        isFlipped &&
        (event.key === '1' ||
          event.key === '2' ||
          event.key === '3' ||
          event.key === '4')
      ) {
        event.preventDefault();
        void handleRate(Number(event.key) as FSRSRating);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        handleNavigate(1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        handleNavigate(-1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeItem, isFlipped, handleRate, handleNavigate]);

  const busy = loadingCurriculum || isLoading;
  const retentionLabel =
    stats.seenCards > 0
      ? `%${Math.round(stats.averageRetrievabilityPercent)}`
      : '—';

  return (
    <article className="stack-lg ds-panel-enter">
      <header className="cluster-between">
        <div className="stack-xs">
          <h1>{meta.h1}</h1>
          <p className="text-muted prose">
            FSRS aralıklı tekrar algoritmasıyla temel kavramları, formülleri ve
            kritik kazanım ayrıntılarını tam unutacağın gün tekrar et.
          </p>
        </div>
        <div className="cluster-sm">
          <Badge
            tone="accent"
            icon={<IconLayers size={14} />}
            className="tabular-nums"
          >
            Oturum: {reviewedCount} kart
          </Badge>
          <Link to="/hata-kutusu" className="ds-btn ds-btn--secondary ds-btn--sm">
            <IconArchive size={15} />
            <span>Hata Kutusu</span>
          </Link>
        </div>
      </header>

      {/* Stats Strip */}
      <section className="ds-stat-strip" aria-label="Flashkart istatistikleri">
        <div className="ds-stat-item">
          <span className="ds-stat-label">Tekrarı Gelen</span>
          <span className="ds-stat-value tabular-nums">{stats.dueCards}</span>
          <span className="ds-stat-delta">Öncelikli FSRS kuyruğu</span>
        </div>
        <div className="ds-stat-item">
          <span className="ds-stat-label">Yeni Kart</span>
          <span className="ds-stat-value tabular-nums">{stats.newCards}</span>
          <span className="ds-stat-delta tabular-nums">
            Toplam {stats.totalCards} kart içinde
          </span>
        </div>
        <div className="ds-stat-item">
          <span className="ds-stat-label">Hatırlama Oranı</span>
          <span className="ds-stat-value tabular-nums">{retentionLabel}</span>
          <span className="ds-stat-delta tabular-nums">
            {stats.masteredCards} ustalaşılan kart
          </span>
        </div>
      </section>

      {/* Filters Panel with Segmented Grade Control */}
      <section className="ds-panel" aria-label="Flashkart filtreleri">
        <div className="grid-3">
          <div className="ds-field">
            <span className="ds-label">Sınıf</span>
            <div
              className="ds-segmented ds-segmented--full"
              role="group"
              aria-label="Flashkart sınıfı"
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
            <label htmlFor="fc-subject" className="ds-label">
              Ders
            </label>
            <select
              id="fc-subject"
              className="ds-select"
              value={subjectId}
              onChange={(e) =>
                setSubjectId(e.target.value as SubjectId | 'all')
              }
            >
              <option value="all">Tüm Dersler</option>
              {GRADE_SUBJECT_IDS[grade].map((id) => (
                <option key={id} value={id}>
                  {SUBJECT_LABELS[id]}
                </option>
              ))}
            </select>
          </div>

          <div className="ds-field">
            <label htmlFor="fc-unit" className="ds-label">
              Ünite / Tema
            </label>
            <select
              id="fc-unit"
              className="ds-select"
              value={unitId}
              disabled={subjectId === 'all' || availableUnits.length === 0}
              onChange={(e) => setUnitId(e.target.value)}
            >
              <option value="all">
                {subjectId === 'all' ? 'Önce bir ders seç' : 'Tüm Üniteler'}
              </option>
              {availableUnits.map((unit) => (
                <option key={unit.id} value={unit.id}>
                  {unit.title}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Signature Centered Study Deck Stage */}
      {busy ? (
        <div className="ds-panel" role="status" aria-live="polite">
          <div className="cluster-sm">
            <span className="ds-spinner" aria-hidden="true" />
            <span className="text-sm text-muted">
              {grade}. sınıf flashkart destesi hazırlanıyor...
            </span>
          </div>
        </div>
      ) : !activeItem ? (
        <EmptyState
          title="Bu destedeki tekrarlar tamamlandı"
          description="Seçili filtrede şu an tekrarı gelen veya yeni kart kalmadı. Farklı bir ders ya da sınıf seçerek çalışmaya devam edebilirsin."
          action={
            <Button
              variant="primary"
              onClick={() => {
                setSubjectId('all');
                setUnitId('all');
              }}
            >
              Tüm Dersleri Göster
            </Button>
          }
          secondaryAction={
            <Link to="/soru-bankasi" className="ds-btn ds-btn--secondary">
              Soru Bankasına Geç
            </Link>
          }
        />
      ) : (
        <section
          className="stack"
          aria-label="Aktif flashkart çalışma destesi"
          style={{ maxWidth: '46rem', width: '100%', marginInline: 'auto' }}
        >
          {/* Deck Navigation Header */}
          <div className="cluster-between">
            <div className="cluster-sm">
              <Badge tone="neutral" className="tabular-nums">
                {safeOffset + 1} / {queue.length}
              </Badge>
              <Badge tone={activeItem.isNew ? 'accent' : 'warn'}>
                {activeItem.isNew ? 'Yeni Kart' : 'FSRS Tekrar'}
              </Badge>
              <Badge tone="neutral">
                {SUBJECT_LABELS[activeItem.card.subjectId]}
              </Badge>
              {unitTitleMap.get(activeItem.card.unitId) ? (
                <span className="text-xs text-muted">
                  {unitTitleMap.get(activeItem.card.unitId)}
                </span>
              ) : null}
            </div>

            <div className="cluster-sm">
              <Button
                size="sm"
                variant="outline"
                leftIcon={<IconArrowLeft size={14} />}
                disabled={queue.length <= 1}
                aria-label="Önceki kart"
                onClick={() => handleNavigate(-1)}
              >
                Önceki
              </Button>
              <Button
                size="sm"
                variant="outline"
                rightIcon={<IconArrowRight size={14} />}
                disabled={queue.length <= 1}
                aria-label="Sonraki kart"
                onClick={() => handleNavigate(1)}
              >
                Sonraki
              </Button>
            </div>
          </div>

          {/* 3D Flip Card (GPU-light CSS, instant swap under data-motion="none") */}
          <div
            className={isFlipped ? 'ds-flashcard is-flipped' : 'ds-flashcard'}
            onClick={() => setIsFlipped((prev) => !prev)}
            role="button"
            tabIndex={0}
            aria-pressed={isFlipped}
            aria-label={
              isFlipped
                ? 'Kartın arka yüzü açık. Ön yüze dönmek için tıkla veya Boşluk tuşuna bas.'
                : 'Kartın ön yüzü açık. Cevabı görmek için tıkla veya Boşluk tuşuna bas.'
            }
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                setIsFlipped((prev) => !prev);
              }
            }}
            style={{ cursor: 'pointer' }}
          >
            <div className="ds-flashcard-inner" style={{ minHeight: '19rem' }}>
              {/* Front Face */}
              <div
                className="ds-flashcard-face ds-flashcard-front"
                style={{ minHeight: '19rem', justifyContent: 'space-between' }}
              >
                <div className="cluster-between">
                  <Badge tone="accent">Ön Yüz · Kavram</Badge>
                  <span className="text-xs text-muted">
                    Çevir: <kbd className="ds-kbd">Space</kbd>
                  </span>
                </div>

                <div
                  className="stack-sm"
                  style={{ textAlign: 'center', paddingBlock: 'var(--space-4)' }}
                >
                  {activeItem.card.svg ? (
                    <SvgStage
                      svg={activeItem.card.svg}
                      framed={false}
                      maxHeight={190}
                    />
                  ) : null}

                  <p
                    className="reading-surface"
                    style={{
                      fontSize: 'var(--text-xl)',
                      fontWeight: 'var(--weight-semibold)',
                    }}
                  >
                    {activeItem.card.front}
                  </p>
                </div>

                <div
                  onClick={(e) => e.stopPropagation()}
                  className="cluster-between"
                >
                  {activeItem.card.hint ? (
                    <div className="stack-xs" style={{ width: '100%' }}>
                      <div>
                        <Button
                          size="sm"
                          variant="ghost"
                          leftIcon={<IconInfo size={14} />}
                          aria-expanded={showHint}
                          onClick={() => setShowHint((prev) => !prev)}
                        >
                          {showHint ? 'İpucunu Gizle' : 'İpucu Göster'}
                        </Button>
                      </div>
                      {showHint ? (
                        <div className="ds-callout">
                          <span className="text-sm">
                            {activeItem.card.hint}
                          </span>
                        </div>
                      ) : null}
                    </div>
                  ) : (
                    <span className="text-xs text-muted">
                      Cevabı zihninden söyle, sonra kartı çevir.
                    </span>
                  )}
                </div>
              </div>

              {/* Back Face */}
              <div
                className="ds-flashcard-face ds-flashcard-back"
                style={{ minHeight: '19rem', justifyContent: 'space-between' }}
              >
                <div className="cluster-between">
                  <Badge tone="success" icon={<IconCheck size={13} />}>
                    Arka Yüz · Cevap
                  </Badge>
                  <span className="text-xs text-muted tabular-nums">
                    Tekrar: {activeItem.state.reps} · Kararlılık:{' '}
                    {activeItem.state.stability.toFixed(1)} gün
                  </span>
                </div>

                <div
                  className="stack-sm"
                  style={{ textAlign: 'center', paddingBlock: 'var(--space-4)' }}
                >
                  <p
                    className="reading-surface"
                    style={{ fontSize: 'var(--text-lg)' }}
                  >
                    {activeItem.card.back}
                  </p>
                </div>

                <div className="cluster-between">
                  {activeItem.card.tags && activeItem.card.tags.length > 0 ? (
                    <div className="cluster-sm">
                      {activeItem.card.tags.map((tag) => (
                        <Badge key={tag} tone="neutral">
                          #{tag}
                        </Badge>
                      ))}
                    </div>
                  ) : (
                    <span className="text-xs text-muted">
                      Aşağıdan hatırlama düzeyini seç.
                    </span>
                  )}
                  <span className="text-xs text-muted">
                    <kbd className="ds-kbd">1</kbd>–
                    <kbd className="ds-kbd">4</kbd> puanla
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Flip CTA or Centered FSRS Rating Strip */}
          {!isFlipped ? (
            <div className="ds-panel">
              <div className="cluster-between">
                <Button
                  variant="primary"
                  size="lg"
                  leftIcon={<IconRotateCw size={17} />}
                  onClick={() => setIsFlipped(true)}
                >
                  Cevabı Göster
                </Button>
                <div className="cluster-sm text-xs text-muted">
                  <span>
                    <kbd className="ds-kbd">Space</kbd> çevir
                  </span>
                  <span>
                    <kbd className="ds-kbd">←</kbd>{' '}
                    <kbd className="ds-kbd">→</kbd> gezin
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="ds-panel stack-sm">
              <div className="cluster-between">
                <strong className="text-sm">
                  Hatırlama Düzeyini Puanla (FSRS)
                </strong>
                <span className="text-xs text-muted">
                  Klavye: <kbd className="ds-kbd">1</kbd> ·{' '}
                  <kbd className="ds-kbd">2</kbd> ·{' '}
                  <kbd className="ds-kbd">3</kbd> ·{' '}
                  <kbd className="ds-kbd">4</kbd>
                </span>
              </div>
              <div className="grid-2">
                {RATING_BUTTONS.map((btn) => (
                  <Button
                    key={btn.rating}
                    variant={btn.variant}
                    disabled={isSubmitting}
                    onClick={() => void handleRate(btn.rating)}
                  >
                    <kbd className="ds-kbd">{btn.keyCap}</kbd>
                    <span>{btn.label}</span>
                    {schedulePreview ? (
                      <span className="text-xs tabular-nums">
                        (
                        {formatIntervalPreview(
                          schedulePreview.map[btn.rating],
                          schedulePreview.nowMs,
                        )}
                        )
                      </span>
                    ) : null}
                  </Button>
                ))}
              </div>
            </div>
          )}
        </section>
      )}
    </article>
  );
}

export default FlashcardsPage;
