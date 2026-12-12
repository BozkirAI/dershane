import { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  Badge,
  Button,
  EmptyState,
  IconArrowRight,
  IconBookmark,
  IconCheck,
  IconChevronDown,
  IconChevronRight,
  IconClipboardCheck,
  IconFileText,
  IconFlask,
  IconLayers,
  IconPenTool,
  RadialProgressRing,
} from '../components/ui';
import { loadSubjectCurriculum } from '../data/curriculum/loader';
import { useStorage } from '../hooks';
import {
  buildCourseSchema,
  parseGradeParam,
  slugToSubjectId,
  SUBJECT_LABELS,
  subjectIdToSlug,
  usePageSeo,
} from '../seo';
import { getSimulationsBySubject } from '../simulations';
import type { Grade, SubjectCurriculum, SubjectId, Track } from '../types';

const SUBJECT_CODES: Record<SubjectId, string> = {
  matematik: 'MAT',
  fizik: 'FİZ',
  kimya: 'KİM',
  biyoloji: 'BİY',
  edebiyat: 'EDB',
  tarih: 'TAR',
  cografya: 'COĞ',
  felsefe: 'FEL',
  ingilizce: 'İNG',
  din_kulturu: 'DİN',
};

const TRACK_LABELS: Record<Track, string> = {
  ortak: 'Ortak Ders',
  sayisal: 'Sayısal Alan',
  esit_agirlik: 'Eşit Ağırlık',
  sozel: 'Sözel Alan',
};

function formatSubjectCode(grade: Grade, subjectId: SubjectId): string {
  return `${String(grade).padStart(2, '0')}·${SUBJECT_CODES[subjectId]}`;
}

export function SubjectPage() {
  const { grade: rawGrade, subjectId: rawSubject } = useParams();
  const [searchParams] = useSearchParams();
  const targetUnitId = searchParams.get('unit');

  const grade = parseGradeParam(rawGrade) ?? 9;
  const subjectId = slugToSubjectId(rawSubject) ?? 'matematik';
  const subjectLabel = SUBJECT_LABELS[subjectId];
  const slug = subjectIdToSlug(subjectId);

  const { preferences } = useStorage();

  const [subject, setSubject] = useState<SubjectCurriculum | null>(null);
  const [loading, setLoading] = useState(true);
  const [expandedUnitIds, setExpandedUnitIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    void loadSubjectCurriculum(grade, subjectId)
      .then((loaded) => {
        if (!cancelled) {
          setSubject(loaded ?? null);
          if (loaded) {
            const initial = new Set<string>();
            if (targetUnitId && loaded.units.some((u) => u.id === targetUnitId)) {
              initial.add(targetUnitId);
            } else if (loaded.units[0]) {
              initial.add(loaded.units[0].id);
            }
            setExpandedUnitIds(initial);
          }
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setSubject(null);
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [grade, subjectId, targetUnitId]);

  useEffect(() => {
    if (!targetUnitId || loading || !subject) return;
    const el = document.getElementById(`unit-${targetUnitId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [targetUnitId, loading, subject]);

  const courseSchema = useMemo(
    () =>
      buildCourseSchema({
        grade,
        subjectId,
        description:
          subject?.description ??
          `${grade}. sınıf ${subjectLabel} konu anlatımları, dört kademeli test soruları, açık uçlu yazılı rubrikleri ve flashkartları.`,
        unitsCount: subject?.units.length,
      }),
    [grade, subjectId, subjectLabel, subject],
  );

  const meta = usePageSeo(
    `/ders/${grade}/${slug}`,
    { grade, subjectId },
    courseSchema,
  );

  const understoodSet = useMemo(
    () => new Set(preferences.understoodTopics),
    [preferences.understoodTopics],
  );
  const bookmarkedSet = useMemo(
    () => new Set(preferences.bookmarkedTopics),
    [preferences.bookmarkedTopics],
  );

  const subjectSimulations = useMemo(
    () => getSimulationsBySubject(subjectId),
    [subjectId],
  );

  const progress = useMemo(() => {
    if (!subject) return { total: 0, done: 0, pct: 0 };
    const topics = subject.units.flatMap((u) => u.topics);
    const done = topics.filter((t) => understoodSet.has(t.id)).length;
    const pct = topics.length > 0 ? Math.round((done / topics.length) * 100) : 0;
    return { total: topics.length, done, pct };
  }, [subject, understoodSet]);

  const allExpanded =
    subject !== null &&
    subject.units.length > 0 &&
    subject.units.every((u) => expandedUnitIds.has(u.id));

  const toggleAllUnits = () => {
    if (!subject) return;
    if (allExpanded) {
      setExpandedUnitIds(new Set());
    } else {
      setExpandedUnitIds(new Set(subject.units.map((u) => u.id)));
    }
  };

  const toggleUnit = (unitId: string) => {
    setExpandedUnitIds((prev) => {
      const next = new Set(prev);
      if (next.has(unitId)) {
        next.delete(unitId);
      } else {
        next.add(unitId);
      }
      return next;
    });
  };

  const jumpToUnit = (unitId: string) => {
    setExpandedUnitIds((prev) => {
      const next = new Set(prev);
      next.add(unitId);
      return next;
    });
    window.setTimeout(() => {
      document
        .getElementById(`unit-${unitId}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 20);
  };

  return (
    <article className="stack-lg ds-panel-enter">
      {/* Breadcrumb */}
      <nav aria-label="Konum yolu" className="cluster-sm text-sm text-muted">
        <Link to="/">Ana Sayfa</Link>
        <IconChevronRight size={14} />
        <Link to={`/sinif/${grade}`}>{grade}. Sınıf</Link>
        <IconChevronRight size={14} />
        <span aria-current="page">{subject?.name ?? subjectLabel}</span>
      </nav>

      {loading ? (
        <div className="ds-panel">
          <div className="cluster-sm" role="status" aria-live="polite">
            <span className="ds-spinner" aria-hidden="true" />
            <span className="text-sm text-muted">
              {grade}. sınıf {subjectLabel} içeriği yükleniyor...
            </span>
          </div>
        </div>
      ) : !subject ? (
        <div className="stack">
          <h1 className="sr-only">{meta.h1}</h1>
          <EmptyState
            title="Bu sınıf için ders bulunamadı"
            description={`${grade}. sınıf müfredatında ${subjectLabel} dersi yer almıyor olabilir.`}
            action={
              <Link to={`/sinif/${grade}`} className="ds-btn ds-btn--primary">
                {grade}. Sınıf Derslerine Dön
              </Link>
            }
          />
        </div>
      ) : (
        <>
          {/* Elevated Subject Header Panel */}
          <section className="ds-panel stack">
            <div className="cluster-between" style={{ alignItems: 'flex-start' }}>
              <div className="stack-xs min-w-0">
                <div className="cluster-sm">
                  <span className="ds-course-code">
                    {formatSubjectCode(subject.grade, subject.id)}
                  </span>
                  <Badge tone="accent">
                    {subject.curriculumVersion === 'eski_ayt'
                      ? 'AYT Müfredatı'
                      : 'Maarif Modeli'}
                  </Badge>
                  {subject.grade === 11 ? (
                    <Badge tone="neutral">{TRACK_LABELS[subject.track]}</Badge>
                  ) : null}
                </div>
                <h1>{meta.h1}</h1>
                <p className="prose text-sm text-muted">{subject.description}</p>
              </div>

              <div className="cluster-sm">
                <RadialProgressRing
                  value={progress.pct}
                  size={64}
                  strokeWidth={5}
                  tone={progress.pct === 100 ? 'success' : 'accent'}
                  ariaLabel={`${subject.name} konu tamamlanma oranı yüzde ${progress.pct}`}
                />
                <div className="stack-xs">
                  <span className="ds-label tabular-nums">
                    {progress.done} / {progress.total} konu
                  </span>
                  <span className="text-xs text-muted tabular-nums">
                    {subject.questions.length} soru · {subject.flashcards.length} kart
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div
              className="cluster-sm"
              role="group"
              aria-label="Ders çalışma araçları"
              style={{
                paddingBlockStart: 'var(--space-3)',
                borderBlockStart: '1px solid var(--border)',
              }}
            >
              <Link
                to={`/soru-bankasi?grade=${grade}&subject=${subject.id}`}
                className="ds-btn ds-btn--primary ds-btn--sm"
              >
                <IconFileText size={15} />
                <span>Soru Çöz ({subject.questions.length})</span>
              </Link>
              <Link
                to={`/deneme?grade=${grade}&subject=${subject.id}`}
                className="ds-btn ds-btn--secondary ds-btn--sm"
              >
                <IconClipboardCheck size={15} />
                <span>Sarmal Deneme</span>
              </Link>
              <Link
                to={`/flashkartlar?grade=${grade}&subject=${subject.id}`}
                className="ds-btn ds-btn--secondary ds-btn--sm"
              >
                <IconLayers size={15} />
                <span>Flashkart ({subject.flashcards.length})</span>
              </Link>
              <Link
                to={`/yazili?grade=${grade}&subject=${subject.id}`}
                className="ds-btn ds-btn--secondary ds-btn--sm"
              >
                <IconPenTool size={15} />
                <span>Açık Uçlu Yazılı ({subject.openEndedQuestions.length})</span>
              </Link>
              <Link
                to={`/simulasyonlar?grade=${grade}&subject=${subject.id}`}
                className="ds-btn ds-btn--soft ds-btn--sm"
              >
                <IconFlask size={15} />
                <span>
                  Simülasyonlar
                  {subjectSimulations.length > 0 ? ` (${subjectSimulations.length})` : ''}
                </span>
              </Link>
            </div>
          </section>

          {/* Quick Unit Jump Bar & Expand/Collapse All */}
          <div className="ds-panel" style={{ padding: 'var(--space-3) var(--space-4)' }}>
            <div className="cluster-between">
              <div className="cluster-sm">
                <span className="ds-label">Üniteler:</span>
                <div className="ds-unit-pills">
                  {subject.units.map((unit) => {
                    const unitDone =
                      unit.topics.length > 0 &&
                      unit.topics.every((t) => understoodSet.has(t.id));
                    const isOpen = expandedUnitIds.has(unit.id);
                    const pillClasses = [
                      'ds-unit-pill',
                      unitDone ? 'is-done' : '',
                      isOpen && !unitDone ? 'is-active' : '',
                    ]
                      .filter(Boolean)
                      .join(' ');
                    return (
                      <button
                        key={unit.id}
                        type="button"
                        className={pillClasses}
                        title={unit.title}
                        onClick={() => jumpToUnit(unit.id)}
                      >
                        Ü{unit.order}
                      </button>
                    );
                  })}
                </div>
              </div>

              <Button variant="outline" size="sm" onClick={toggleAllUnits}>
                {allExpanded ? 'Tüm Üniteleri Daralt' : 'Tüm Üniteleri Aç'}
              </Button>
            </div>
          </div>

          {/* Unit Accordions — Clean Editorial Ledger inside each Unit Panel */}
          <section className="stack" aria-labelledby="units-heading">
            <h2 id="units-heading" className="sr-only">
              Ünite ve Konu Listesi
            </h2>
            {subject.units.map((unit) => {
              const isOpen = expandedUnitIds.has(unit.id);
              const unitDoneCount = unit.topics.filter((t) =>
                understoodSet.has(t.id),
              ).length;
              const unitPct =
                unit.topics.length > 0
                  ? Math.round((unitDoneCount / unit.topics.length) * 100)
                  : 0;

              return (
                <section
                  key={unit.id}
                  id={`unit-${unit.id}`}
                  className="ds-panel cv-auto"
                  style={{ padding: 0, overflow: 'hidden' }}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`panel-${unit.id}`}
                    className="ds-ledger-row-btn"
                    style={{
                      padding: 'var(--space-4) var(--space-5)',
                      borderBlockEnd: isOpen ? '1px solid var(--border)' : 0,
                    }}
                    onClick={() => toggleUnit(unit.id)}
                  >
                    <div className="stack-xs min-w-0">
                      <div className="cluster-sm">
                        <span className="ds-course-code">Ü{unit.order}</span>
                        <span
                          style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'var(--text-lg)',
                            fontWeight: 600,
                            color: 'var(--text)',
                          }}
                        >
                          {unit.title}
                        </span>
                      </div>
                      <span className="text-xs text-muted tabular-nums">
                        {unitDoneCount} / {unit.topics.length} konu anlaşıldı · %{unitPct}
                      </span>
                    </div>

                    <div className="cluster-sm">
                      {unitPct === 100 ? (
                        <Badge tone="success" icon={<IconCheck size={13} />}>
                          Tamamlandı
                        </Badge>
                      ) : null}
                      <span
                        className="text-muted"
                        style={{ display: 'inline-flex' }}
                        aria-hidden="true"
                      >
                        {isOpen ? (
                          <IconChevronDown size={18} />
                        ) : (
                          <IconChevronRight size={18} />
                        )}
                      </span>
                    </div>
                  </button>

                  {isOpen ? (
                    <div
                      id={`panel-${unit.id}`}
                      style={{ padding: '0 var(--space-5)' }}
                    >
                      <ul className="list-unstyled">
                        {unit.topics.map((topic, idx) => {
                          const isUnderstood = understoodSet.has(topic.id);
                          const isBookmarked = bookmarkedSet.has(topic.id);
                          const hasNote = Boolean(preferences.topicNotes[topic.id]?.trim());
                          const topicPath = `/konu/${grade}/${slug}/${topic.id}`;

                          return (
                            <li
                              key={topic.id}
                              className="ds-ledger-row"
                              style={{
                                alignItems: 'flex-start',
                                paddingBlock: 'var(--space-4)',
                                borderBlockEnd:
                                  idx === unit.topics.length - 1
                                    ? 0
                                    : '1px solid var(--border)',
                              }}
                            >
                              <div className="stack-xs min-w-0" style={{ flex: '1 1 20rem' }}>
                                <div className="cluster-sm">
                                  <span className="ds-course-code">
                                    {unit.order}.{idx + 1}
                                  </span>
                                  <Link
                                    to={topicPath}
                                    style={{
                                      fontWeight: 600,
                                      fontSize: 'var(--text-base)',
                                      color: 'var(--text)',
                                      textDecoration: 'none',
                                    }}
                                  >
                                    {topic.title}
                                  </Link>
                                </div>
                                <p className="text-sm text-muted">{topic.ozet}</p>
                                <div className="cluster-sm">
                                  {isUnderstood ? (
                                    <Badge tone="success" icon={<IconCheck size={12} />}>
                                      Anladım
                                    </Badge>
                                  ) : (
                                    <Badge tone="neutral">Çalışılmadı</Badge>
                                  )}
                                  {isBookmarked ? (
                                    <Badge tone="warn" icon={<IconBookmark size={12} />}>
                                      Yer İmli
                                    </Badge>
                                  ) : null}
                                  {hasNote ? (
                                    <Badge tone="accent" icon={<IconFileText size={12} />}>
                                      Notlu
                                    </Badge>
                                  ) : null}
                                  <span className="text-xs text-muted tabular-nums">
                                    {topic.kazanimlar.length} kazanım ·{' '}
                                    {topic.anahtarKavramlar.length} kavram
                                  </span>
                                </div>
                              </div>

                              <Link
                                to={topicPath}
                                className="ds-btn ds-btn--soft ds-btn--sm"
                              >
                                <span>Konuya Gir</span>
                                <IconArrowRight size={14} />
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ) : null}
                </section>
              );
            })}
          </section>
        </>
      )}
    </article>
  );
}

export default SubjectPage;
