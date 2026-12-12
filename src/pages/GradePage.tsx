import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  IconArrowRight,
  IconBookA,
  IconCheck,
  IconChevronRight,
  IconClipboardCheck,
  IconGraduationCap,
  RadialProgressRing,
  Tabs,
  type TabItem,
} from '../components/ui';
import { loadGradeCurriculum } from '../data/curriculum/loader';
import { useStorage } from '../hooks';
import {
  buildBreadcrumbSchema,
  parseGradeParam,
  subjectIdToSlug,
  usePageSeo,
} from '../seo';
import type { Grade, SubjectCurriculum, SubjectId, Track } from '../types';

type TrackFilter = 'tumu' | Track;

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
  ortak: 'Ortak',
  sayisal: 'Sayısal',
  esit_agirlik: 'Eşit Ağırlık',
  sozel: 'Sözel',
};

const GRADE_11_TRACK_SUBJECTS: Record<
  Exclude<TrackFilter, 'tumu'>,
  readonly SubjectId[]
> = {
  ortak: ['edebiyat', 'tarih', 'felsefe', 'ingilizce', 'din_kulturu'],
  sayisal: [
    'matematik',
    'fizik',
    'kimya',
    'biyoloji',
    'edebiyat',
    'tarih',
    'felsefe',
    'ingilizce',
    'din_kulturu',
  ],
  esit_agirlik: [
    'matematik',
    'cografya',
    'edebiyat',
    'tarih',
    'felsefe',
    'ingilizce',
    'din_kulturu',
  ],
  sozel: ['edebiyat', 'tarih', 'cografya', 'felsefe', 'ingilizce', 'din_kulturu'],
};

function formatSubjectCode(grade: Grade, subjectId: SubjectId): string {
  return `${String(grade).padStart(2, '0')}·${SUBJECT_CODES[subjectId]}`;
}

export function GradePage() {
  const { grade: rawGrade } = useParams();
  const navigate = useNavigate();
  const { preferences, updatePreferences } = useStorage();
  const grade: Grade = parseGradeParam(rawGrade) ?? preferences.selectedGrade ?? 9;

  const breadcrumbSchema = useMemo(
    () =>
      buildBreadcrumbSchema([
        { name: 'Ana Sayfa', path: '/' },
        { name: `${grade}. Sınıf`, path: `/sinif/${grade}` },
      ]),
    [grade],
  );

  const meta = usePageSeo(`/sinif/${grade}`, { grade }, breadcrumbSchema);

  const [subjects, setSubjects] = useState<SubjectCurriculum[]>([]);
  const [loading, setLoading] = useState(true);
  const [trackFilter, setTrackFilter] = useState<TrackFilter>('tumu');

  useEffect(() => {
    setTrackFilter('tumu');
  }, [grade]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    void loadGradeCurriculum(grade)
      .then((data) => {
        if (!cancelled) {
          setSubjects(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setSubjects([]);
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [grade]);

  const understoodSet = useMemo(
    () => new Set(preferences.understoodTopics),
    [preferences.understoodTopics],
  );

  const filteredSubjects = useMemo(() => {
    if (grade !== 11 || trackFilter === 'tumu') {
      return subjects;
    }
    const allowed = new Set(GRADE_11_TRACK_SUBJECTS[trackFilter]);
    return subjects.filter((subject) => allowed.has(subject.id));
  }, [grade, subjects, trackFilter]);

  const summary = useMemo(() => {
    let topicsTotal = 0;
    let topicsDone = 0;
    let questionsTotal = 0;
    let flashcardsTotal = 0;
    let unitsTotal = 0;

    for (const subject of filteredSubjects) {
      unitsTotal += subject.units.length;
      questionsTotal += subject.questions.length;
      flashcardsTotal += subject.flashcards.length;
      for (const unit of subject.units) {
        for (const topic of unit.topics) {
          topicsTotal += 1;
          if (understoodSet.has(topic.id)) {
            topicsDone += 1;
          }
        }
      }
    }

    const percent =
      topicsTotal > 0 ? Math.round((topicsDone / topicsTotal) * 100) : 0;

    return {
      subjectsCount: filteredSubjects.length,
      unitsTotal,
      topicsTotal,
      topicsDone,
      questionsTotal,
      flashcardsTotal,
      percent,
    };
  }, [filteredSubjects, understoodSet]);

  const trackTabs: TabItem[] = useMemo(
    () => [
      { id: 'tumu', label: 'Tümü', badge: subjects.length },
      { id: 'sayisal', label: 'Sayısal', badge: GRADE_11_TRACK_SUBJECTS.sayisal.length },
      {
        id: 'esit_agirlik',
        label: 'Eşit Ağırlık',
        badge: GRADE_11_TRACK_SUBJECTS.esit_agirlik.length,
      },
      { id: 'sozel', label: 'Sözel', badge: GRADE_11_TRACK_SUBJECTS.sozel.length },
      { id: 'ortak', label: 'Yalnızca Ortak', badge: GRADE_11_TRACK_SUBJECTS.ortak.length },
    ],
    [subjects.length],
  );

  const curriculumBadgeLabel =
    grade === 11
      ? 'AYT Temelli Alan Müfredatı'
      : 'Türkiye Yüzyılı Maarif Modeli';

  return (
    <article className="stack-lg ds-panel-enter">
      {/* Breadcrumb */}
      <nav aria-label="Konum yolu" className="cluster-sm text-sm text-muted">
        <Link to="/">Ana Sayfa</Link>
        <IconChevronRight size={14} />
        <span aria-current="page">{grade}. Sınıf</span>
      </nav>

      {/* Grade Header Panel */}
      <section className="ds-panel stack">
        <div className="cluster-between">
          <div className="cluster-sm">
            <Badge tone="accent" size="md" icon={<IconGraduationCap size={14} />}>
              {curriculumBadgeLabel}
            </Badge>
            <Badge tone="neutral" size="md">
              Anadolu ve Fen Lisesi
            </Badge>
          </div>

          <div className="ds-segmented" role="group" aria-label="Sınıf değiştir">
            {([9, 10, 11] as const).map((g) => (
              <button
                key={g}
                type="button"
                className="ds-segmented-btn"
                aria-pressed={grade === g}
                onClick={() => navigate(`/sinif/${g}`)}
              >
                {g}. Sınıf
              </button>
            ))}
          </div>
        </div>

        <div className="cluster-between">
          <div className="stack-xs">
            <h1>{meta.h1}</h1>
            <p className="text-sm text-muted prose">{meta.description}</p>
          </div>

          {preferences.selectedGrade !== grade ? (
            <Button
              variant="soft"
              size="sm"
              leftIcon={<IconCheck size={15} />}
              onClick={() => updatePreferences({ selectedGrade: grade })}
            >
              Varsayılan Sınıf Yap
            </Button>
          ) : (
            <Badge tone="success" dot size="md">
              Aktif Sınıfın
            </Badge>
          )}
        </div>

        {/* Stat Strip */}
        <div className="ds-stat-strip">
          <div className="ds-stat-item">
            <span className="ds-stat-label">Ders / Ünite</span>
            <span className="ds-stat-value tabular-nums">
              {summary.subjectsCount} / {summary.unitsTotal}
            </span>
            <span className="ds-stat-delta">Aktif görünüm</span>
          </div>
          <div className="ds-stat-item">
            <span className="ds-stat-label">Anlaşılan Konu</span>
            <span className="ds-stat-value tabular-nums">
              {summary.topicsDone} / {summary.topicsTotal}
            </span>
            <span className="ds-stat-delta tabular-nums">%{summary.percent} tamamlandı</span>
          </div>
          <div className="ds-stat-item">
            <span className="ds-stat-label">Test Sorusu</span>
            <span className="ds-stat-value tabular-nums">{summary.questionsTotal}</span>
            <span className="ds-stat-delta">4 zorluk kademesi</span>
          </div>
          <div className="ds-stat-item">
            <span className="ds-stat-label">Bilgi Kartı</span>
            <span className="ds-stat-value tabular-nums">{summary.flashcardsTotal}</span>
            <span className="ds-stat-delta">FSRS aralıklı tekrar</span>
          </div>
        </div>

        {/* Grade 11 Track Filter */}
        {grade === 11 ? (
          <div className="stack-xs">
            <span className="ds-label">Alan Filtresi</span>
            <Tabs
              items={trackTabs}
              value={trackFilter}
              onChange={(id) => setTrackFilter(id as TrackFilter)}
              ariaLabel="11. sınıf alan filtresi"
              hidePanel
            />
          </div>
        ) : null}
      </section>

      {/* Subject Cards Grid */}
      <section className="stack" aria-labelledby="grade-subjects-heading">
        <div className="cluster-between">
          <h2 id="grade-subjects-heading">{grade}. Sınıf Ders Listesi</h2>
          <div className="cluster-sm">
            <Link
              to={`/deneme?grade=${grade}`}
              className="ds-btn ds-btn--secondary ds-btn--sm"
            >
              <IconClipboardCheck size={15} />
              <span>{grade}. Sınıf Sarmal Deneme</span>
            </Link>
            <Link to="/sozluk" className="ds-btn ds-btn--ghost ds-btn--sm">
              <IconBookA size={15} />
              <span>Kavram Sözlüğü</span>
            </Link>
          </div>
        </div>

        {loading ? (
          <div className="ds-panel">
            <div className="cluster-sm" role="status" aria-live="polite">
              <span className="ds-spinner" aria-hidden="true" />
              <span className="text-sm text-muted">
                {grade}. sınıf dersleri yükleniyor...
              </span>
            </div>
          </div>
        ) : filteredSubjects.length === 0 ? (
          <EmptyState
            compact
            title="Bu filtrede ders bulunamadı"
            description="Tüm dersleri görmek için alan filtresini Tümü seçeneğine çevirebilirsin."
            action={
              <Button variant="secondary" size="sm" onClick={() => setTrackFilter('tumu')}>
                Tüm Dersleri Göster
              </Button>
            }
          />
        ) : (
          <div className="grid-auto">
            {filteredSubjects.map((subject, idx) => {
              const slug = subjectIdToSlug(subject.id);
              const topics = subject.units.flatMap((u) => u.topics);
              const doneCount = topics.filter((t) => understoodSet.has(t.id)).length;
              const pct =
                topics.length > 0 ? Math.round((doneCount / topics.length) * 100) : 0;

              return (
                <Card
                  key={subject.id}
                  variant="interactive"
                  padding="md"
                  className="cv-auto ds-stagger"
                  style={{ '--stagger-i': idx } as CSSProperties}
                >
                  <div className="stack-sm">
                    <div className="cluster-between" style={{ alignItems: 'flex-start' }}>
                      <div className="stack-xs min-w-0">
                        <div className="cluster-sm">
                          <span className="ds-course-code">
                            {formatSubjectCode(subject.grade, subject.id)}
                          </span>
                          <Badge tone="neutral">
                            {subject.curriculumVersion === 'eski_ayt' ? 'AYT' : 'Maarif'}
                          </Badge>
                          {subject.grade === 11 ? (
                            <Badge tone="accent">{TRACK_LABELS[subject.track]}</Badge>
                          ) : null}
                        </div>
                        <h3 style={{ fontSize: 'var(--text-lg)' }}>
                          <Link
                            to={`/ders/${subject.grade}/${slug}`}
                            style={{ textDecoration: 'none', color: 'var(--text)' }}
                          >
                            {subject.name}
                          </Link>
                        </h3>
                      </div>

                      <RadialProgressRing
                        value={pct}
                        size={50}
                        tone={pct === 100 ? 'success' : 'accent'}
                        ariaLabel={`${subject.name} ilerleme yüzde ${pct}`}
                      />
                    </div>

                    <p className="text-sm text-muted">{subject.description}</p>

                    {/* Per-unit completion segment bar */}
                    <div
                      className="ds-segment-bar"
                      aria-label={`${subject.name} ünite tamamlanma çubuğu`}
                    >
                      {subject.units.map((unit) => {
                        const unitTotal = unit.topics.length;
                        const unitDone = unit.topics.filter((t) =>
                          understoodSet.has(t.id),
                        ).length;
                        let segClass = 'ds-segment-item';
                        if (unitTotal > 0 && unitDone === unitTotal) {
                          segClass += ' is-done';
                        } else if (unitDone > 0) {
                          segClass += ' is-progress';
                        }
                        return <span key={unit.id} className={segClass} title={unit.title} />;
                      })}
                    </div>

                    <div className="cluster-sm text-xs text-muted tabular-nums">
                      <span>{subject.units.length} ünite</span>
                      <span>·</span>
                      <span>
                        {doneCount}/{topics.length} konu
                      </span>
                      <span>·</span>
                      <span>{subject.questions.length} soru</span>
                      <span>·</span>
                      <span>{subject.flashcards.length} kart</span>
                    </div>

                    {/* Unit Jump Pills */}
                    <div className="ds-unit-pills" aria-label={`${subject.name} üniteleri`}>
                      {subject.units.map((unit) => {
                        const unitDone =
                          unit.topics.length > 0 &&
                          unit.topics.every((t) => understoodSet.has(t.id));
                        return (
                          <Link
                            key={unit.id}
                            to={`/ders/${subject.grade}/${slug}?unit=${encodeURIComponent(unit.id)}`}
                            className={unitDone ? 'ds-unit-pill is-done' : 'ds-unit-pill'}
                            title={unit.title}
                          >
                            Ü{unit.order}
                          </Link>
                        );
                      })}
                    </div>

                    <div
                      className="cluster-between"
                      style={{
                        paddingBlockStart: 'var(--space-2)',
                        borderBlockStart: '1px solid var(--border)',
                      }}
                    >
                      <Link
                        to={`/ders/${subject.grade}/${slug}`}
                        className="ds-btn ds-btn--primary ds-btn--sm"
                      >
                        <span>Dersi Aç</span>
                        <IconArrowRight size={14} />
                      </Link>
                      <div className="cluster-sm">
                        <Link
                          to={`/soru-bankasi?grade=${subject.grade}&subject=${subject.id}`}
                          className="ds-btn ds-btn--ghost ds-btn--sm"
                        >
                          Soru
                        </Link>
                        <Link
                          to={`/flashkartlar?grade=${subject.grade}&subject=${subject.id}`}
                          className="ds-btn ds-btn--ghost ds-btn--sm"
                        >
                          Kart
                        </Link>
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </section>
    </article>
  );
}

export default GradePage;
