import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  IconArchive,
  IconArrowRight,
  IconArrowUpRight,
  IconCalendar,
  IconClipboardCheck,
  IconClock,
  IconFlame,
  IconFlask,
  IconLayers,
  IconPenTool,
  IconPlay,
  IconSearch,
  IconUser,
  IconZap,
  RadialProgressRing,
} from '../components/ui';
import { loadGradeCurriculum } from '../data/curriculum/loader';
import { useErrorBox } from '../hooks/useErrorBox';
import { useFlashcards } from '../hooks/useFlashcards';
import { useStorage } from '../hooks/useStorage';
import {
  buildFaqSchema,
  SUBJECT_LABELS,
  subjectIdToSlug,
  usePageSeo,
} from '../seo';
import { getLast28DaysActivity, getStreakStats } from '../storage';
import type { Grade, SubjectCurriculum, SubjectId, Track } from '../types';
import { LandingPage } from './LandingPage';

const HOME_FAQ = [
  {
    question: 'BozkırEdu Dershane ücretli mi veya üyelik gerektiriyor mu?',
    answer:
      'Hayır. BozkırEdu Dershane tamamen ücretsiz, açık kaynaklı ve bağımsız bir bireysel çalışma aracıdır. Hesap açmadan tüm derslere, çalışma denemelerine ve araçlara erişebilirsiniz.',
  },
  {
    question: 'Hangi sınıf ve okul türlerini kapsıyor?',
    answer:
      'Platform yalnızca 9, 10 ve 11. sınıf Anadolu Lisesi ve Fen Lisesi için Türkiye Yüzyılı Maarif Modeli / MEB konularıyla uyumlu bağımsız çalışma içeriği sunar; resmî MEB kurumu veya özel öğretim kurumu değildir.',
  },
  {
    question: 'Verilerim nerede saklanıyor?',
    answer:
      'Varsayılan yerel modda 0 KB bulut yüklemesi vardır; çözülen sorular, hata kutusu, flashkart tekrarları ve Pomodoro kayıtları yalnızca kendi cihazınızda IndexedDB ve localStorage içinde saklanır; istediğiniz zaman JSON olarak yedekleyebilirsiniz.',
  },
];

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

function formatSubjectCode(grade: Grade, subjectId: SubjectId): string {
  return `${String(grade).padStart(2, '0')}·${SUBJECT_CODES[subjectId]}`;
}

function normalizeTurkish(input: string): string {
  return input
    .replace(/İ/g, 'i')
    .replace(/I/g, 'ı')
    .toLocaleLowerCase('tr-TR')
    .replace(/ı/g, 'i')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c');
}

function computeDaysUntil(dateISO: string): number {
  const [y, m, d] = dateISO.slice(0, 10).split('-').map(Number);
  const now = new Date();
  const todayUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const targetUtc = Date.UTC(y || now.getFullYear(), (m || 1) - 1, d || 1);
  return Math.round((targetUtc - todayUtc) / 86_400_000);
}

function formatDateTR(dateISO: string): string {
  const [y, m, d] = dateISO.slice(0, 10).split('-').map(Number);
  if (!y || !m || !d) return dateISO;
  return new Date(y, m - 1, d).toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'short',
  });
}

function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function CampusDashboard() {
  const faqSchema = useMemo(() => buildFaqSchema(HOME_FAQ), []);
  usePageSeo('/', undefined, faqSchema);

  const { preferences, updatePreferences } = useStorage();
  const activeGrade = preferences.selectedGrade;

  const [subjects, setSubjects] = useState<SubjectCurriculum[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    void loadGradeCurriculum(activeGrade)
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
  }, [activeGrade]);

  const { dueQueue: dueErrors } = useErrorBox({ grade: activeGrade });

  const allGradeFlashcards = useMemo(
    () => subjects.flatMap((subject) => subject.flashcards),
    [subjects],
  );
  const { stats: flashcardStats } = useFlashcards(allGradeFlashcards);

  const activityCells = useMemo(
    () => getLast28DaysActivity(preferences.dailyActivity),
    [preferences.dailyActivity],
  );
  const activityTotals = useMemo(() => {
    let activeDays = 0;
    let totalActions = 0;
    for (const c of activityCells) {
      if (c.count > 0) {
        activeDays += 1;
        totalActions += c.count;
      }
    }
    return { activeDays, totalActions };
  }, [activityCells]);

  const streak = useMemo(
    () => getStreakStats(preferences.dailyActivity),
    [preferences.dailyActivity],
  );
  const todayKey = useMemo(() => getTodayKey(), []);

  const understoodSet = useMemo(
    () => new Set(preferences.understoodTopics),
    [preferences.understoodTopics],
  );

  const gradeStats = useMemo(() => {
    let totalTopics = 0;
    let understoodCount = 0;
    for (const subject of subjects) {
      for (const unit of subject.units) {
        for (const topic of unit.topics) {
          totalTopics += 1;
          if (understoodSet.has(topic.id)) {
            understoodCount += 1;
          }
        }
      }
    }
    const percent =
      totalTopics > 0 ? Math.round((understoodCount / totalTopics) * 100) : 0;
    return { totalTopics, understoodCount, percent };
  }, [subjects, understoodSet]);

  const nextExam = useMemo(() => {
    const upcoming = preferences.examSchedule
      .map((item) => ({ item, days: computeDaysUntil(item.dateISO) }))
      .filter((entry) => entry.days >= 0)
      .sort((a, b) => a.days - b.days);
    return upcoming[0] ?? null;
  }, [preferences.examSchedule]);

  const filteredSubjects = useMemo(() => {
    const q = normalizeTurkish(searchQuery.trim());
    if (!q) return subjects;
    return subjects.filter((subject) => {
      const hay = normalizeTurkish(
        [
          subject.name,
          subject.description,
          ...subject.units.map((u) => u.title),
          ...subject.units.flatMap((u) => u.topics.map((t) => t.title)),
        ].join(' '),
      );
      return hay.includes(q);
    });
  }, [subjects, searchQuery]);

  const isNamed =
    preferences.profile.mode === 'named' && Boolean(preferences.profile.firstName);
  const displayName = isNamed
    ? [preferences.profile.firstName, preferences.profile.lastName]
        .filter(Boolean)
        .join(' ')
    : null;

  const continuePath = preferences.lastVisitedPath || `/sinif/${activeGrade}`;

  return (
    <article className="stack-xl ds-panel-enter">
      {/* Urgent Exam Banner (monochrome inverted pill, <= 3 days) */}
      {nextExam && nextExam.days <= 3 ? (
        <section
          className="ds-urgent-banner"
          aria-label="Yaklaşan yazılı hatırlatması"
        >
          <div className="stack-xs">
            <div className="cluster-sm">
              <span
                className="ds-badge tabular-nums"
                style={{
                  backgroundColor: 'var(--inv-bg, var(--accent))',
                  color: 'var(--inv-ink, var(--accent-fg))',
                }}
              >
                <IconCalendar size={13} />
                <span>
                  {nextExam.days === 0
                    ? 'Yazılı bugün'
                    : nextExam.days === 1
                      ? 'Yazılıya 1 gün kaldı'
                      : `Yazılıya ${nextExam.days} gün kaldı`}
                </span>
              </span>
              <span className="text-xs text-muted">
                {nextExam.item.grade}. Sınıf {SUBJECT_LABELS[nextExam.item.subjectId]} ·{' '}
                {nextExam.item.title}
              </span>
            </div>
            <p className="text-sm">
              Tarih: <strong>{formatDateTR(nextExam.item.dateISO)}</strong> — açık uçlu yazılı
              rubriği veya konu tekrarıyla hazırlanabilirsin.
            </p>
          </div>
          <div className="cluster-sm">
            <Link
              to={`/yazili?grade=${nextExam.item.grade}&subject=${nextExam.item.subjectId}`}
              className="ds-btn ds-btn--primary ds-btn--sm"
            >
              <IconPenTool size={14} />
              <span>Yazılı Pratiği</span>
            </Link>
            <Link to="/takvim" className="ds-btn ds-btn--outline ds-btn--sm">
              Takvimi Yönet
            </Link>
          </div>
        </section>
      ) : null}

      {/* Asymmetric Top Bento: Grade Overview (7 cols) + 28-Day Rhythm & Resume (5 cols) */}
      <section className="ds-bento-hero" aria-label="Sınıf özeti ve çalışma ritmi">
        {/* Left 7 cols */}
        <div
          className="ds-panel"
          style={{ gap: 'var(--space-5)' }}
        >
          <div className="stack-sm">
            <div className="cluster-between">
              {displayName ? (
                <div className="cluster-sm">
                  <Badge tone="neutral">{displayName}</Badge>
                  {preferences.profile.school ? (
                    <span className="text-xs text-muted">{preferences.profile.school}</span>
                  ) : null}
                </div>
              ) : (
                <Link to="/ayarlar" className="ds-btn ds-btn--secondary ds-btn--sm">
                  <IconUser size={14} />
                  <span>Konuk modu · Profilini Ayarlar’dan ekleyebilirsin</span>
                  <IconArrowUpRight size={14} />
                </Link>
              )}

              <div className="ds-segmented" role="group" aria-label="Hızlı sınıf seçimi">
                {([9, 10, 11] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    className="ds-segmented-btn"
                    aria-pressed={activeGrade === g}
                    onClick={() => updatePreferences({ selectedGrade: g })}
                  >
                    {g}. Sınıf
                  </button>
                ))}
              </div>
            </div>

            <div className="stack-xs">
              <div className="cluster-sm">
                <span className="ds-course-code">
                  {activeGrade === 11 ? 'AYT Müfredatı' : 'Maarif Modeli'}
                </span>
                {activeGrade === 11 ? (
                  <Badge tone="neutral">{TRACK_LABELS[preferences.selectedTrack]}</Badge>
                ) : null}
              </div>
              <h1>
                <span className="ds-brand-light">{activeGrade}. Sınıf </span>
                <span className="ds-brand-emphasis">Dersleri</span>
              </h1>
              <p className="text-sm text-muted prose">
                Konu anlatımları, bilgi kartları, hata kutusu, yazılı rubrikleri ve etkileşimli
                simülasyonlarla müfredatı adım adım tamamla.
              </p>
            </div>
          </div>

          <div className="stack">
            {/* Clean 3-Stat Monochrome Grid */}
            <div className="ds-stat-strip">
              <Link
                to="/hata-kutusu"
                className="ds-stat-item"
                style={{ textDecoration: 'none' }}
              >
                <span className="cluster-sm ds-stat-label">
                  <IconArchive size={13} />
                  <span>Hata Kutusu</span>
                </span>
                <span className="ds-stat-value tabular-nums">{dueErrors.length}</span>
                <span className="ds-stat-delta">FSRS tekrar sırası</span>
              </Link>

              <Link
                to="/flashkartlar"
                className="ds-stat-item"
                style={{ textDecoration: 'none' }}
              >
                <span className="cluster-sm ds-stat-label">
                  <IconLayers size={13} />
                  <span>Bilgi Kartları</span>
                </span>
                <span className="ds-stat-value tabular-nums">
                  {flashcardStats.dueCards + flashcardStats.newCards}
                </span>
                <span className="ds-stat-delta tabular-nums">
                  {flashcardStats.dueCards} tekrar · {flashcardStats.newCards} yeni
                </span>
              </Link>

              <Link
                to="/takvim"
                className="ds-stat-item"
                style={{ textDecoration: 'none' }}
              >
                <span className="cluster-sm ds-stat-label">
                  <IconCalendar size={13} />
                  <span>Sıradaki Yazılı</span>
                </span>
                {nextExam ? (
                  <>
                    <span className="ds-stat-value tabular-nums">
                      {nextExam.days === 0
                        ? 'Bugün'
                        : nextExam.days === 1
                          ? 'Yarın'
                          : `${nextExam.days} gün`}
                    </span>
                    <span className="ds-stat-delta">
                      {SUBJECT_LABELS[nextExam.item.subjectId]} ·{' '}
                      {formatDateTR(nextExam.item.dateISO)}
                    </span>
                  </>
                ) : (
                  <>
                    <span className="ds-stat-value">—</span>
                    <span className="ds-stat-delta">Yazılı ekle</span>
                  </>
                )}
              </Link>
            </div>

            {/* Overall Progress Bar */}
            <div className="ds-progress ds-progress--lg">
              <div className="cluster-between text-xs">
                <span className="text-muted">
                  {activeGrade}. Sınıf genel konu ilerlemesi ({gradeStats.understoodCount}/
                  {gradeStats.totalTopics})
                </span>
                <span
                  className="tabular-nums"
                  style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}
                >
                  %{gradeStats.percent}
                </span>
              </div>
              <div
                className="ds-progress-track"
                role="progressbar"
                aria-valuenow={gradeStats.percent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${activeGrade}. sınıf konu ilerlemesi yüzde ${gradeStats.percent}`}
              >
                <div
                  className="ds-progress-fill"
                  style={{ width: `${gradeStats.percent}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right 5 cols: 28-Day Heatmap + Inverted Resume Card + Quick Tools */}
        <div
          className="ds-panel"
          style={{ gap: 'var(--space-4)' }}
        >
          <div className="stack-sm">
            <div className="cluster-between">
              <div className="stack-xs">
                <h2 style={{ fontSize: 'var(--text-base)' }}>Son 28 Gün Çalışma Ritmi</h2>
                <span className="text-xs text-muted tabular-nums">
                  {activityTotals.activeDays} aktif gün · {activityTotals.totalActions} etkinlik
                </span>
              </div>
              <Badge tone="neutral" icon={<IconFlame size={13} />}>
                <span className="tabular-nums">{streak.currentStreak} gün seri</span>
              </Badge>
            </div>

            <div
              className="ds-heatmap"
              role="region"
              aria-label="Son 28 günlük çalışma ısı haritası"
            >
              <div className="ds-heatmap-grid">
                {activityCells.map((cell) => (
                  <div
                    key={cell.date}
                    className={
                      cell.date === todayKey
                        ? 'ds-heatmap-cell is-today'
                        : 'ds-heatmap-cell'
                    }
                    data-level={cell.level}
                    title={`${cell.date}: ${cell.count} çalışma`}
                    aria-label={`${cell.date} tarihinde ${cell.count} çalışma`}
                  />
                ))}
              </div>
              <div className="cluster-between text-xs text-muted">
                <span>4 hafta önce</span>
                <div className="cluster-sm" aria-hidden="true">
                  <span>Az</span>
                  {[0, 1, 2, 3, 4].map((lvl) => (
                    <span
                      key={lvl}
                      className="ds-heatmap-cell"
                      data-level={lvl}
                      style={{ width: '0.7rem', height: '0.7rem', minHeight: '0.7rem' }}
                    />
                  ))}
                  <span>Çok</span>
                </div>
              </div>
            </div>
          </div>

          <div className="stack-sm">
            {/* BozkırEdu Signature Inverted Resume Card */}
            <Link
              to={continuePath}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 'var(--space-3)',
                padding: 'var(--space-4)',
                borderRadius: 'var(--radius-card)',
                backgroundColor: 'var(--inv-bg, var(--accent))',
                color: 'var(--inv-ink, var(--accent-fg))',
                textDecoration: 'none',
              }}
            >
              <div className="stack-xs min-w-0">
                <span
                  className="cluster-sm text-xs"
                  style={{ opacity: 0.82 }}
                >
                  <IconPlay size={12} />
                  <span>Kaldığın yerden devam et</span>
                </span>
                <strong className="text-sm">
                  {preferences.lastVisitedPath
                    ? 'Son çalıştığın sayfayı aç'
                    : `${activeGrade}. Sınıf derslerine başla`}
                </strong>
              </div>
              <span
                aria-hidden="true"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '2.125rem',
                  height: '2.125rem',
                  borderRadius: 'var(--radius-control)',
                  border: '1px solid currentColor',
                  opacity: 0.85,
                  flexShrink: 0,
                }}
              >
                <IconArrowUpRight size={16} />
              </span>
            </Link>

            {/* Quick Launch 2x2 */}
            <div className="grid-2" style={{ gap: 'var(--space-2)' }}>
              <Link to="/deneme" className="ds-btn ds-btn--secondary ds-btn--sm">
                <IconClipboardCheck size={14} />
                <span>Deneme</span>
              </Link>
              <Link to="/sprint" className="ds-btn ds-btn--secondary ds-btn--sm">
                <IconZap size={14} />
                <span>60 sn Sprint</span>
              </Link>
              <Link to="/simulasyonlar" className="ds-btn ds-btn--secondary ds-btn--sm">
                <IconFlask size={14} />
                <span>Simülasyon</span>
              </Link>
              <Link to="/pomodoro" className="ds-btn ds-btn--secondary ds-btn--sm">
                <IconClock size={14} />
                <span>Pomodoro</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Section: Active-Grade Subject Cards */}
      <section className="stack" aria-labelledby="home-subjects-heading">
        <div className="cluster-between">
          <div className="stack-xs">
            <h2 id="home-subjects-heading" style={{ fontSize: 'var(--text-xl)' }}>
              {activeGrade}. Sınıf Ders Listesi
            </h2>
            <p className="text-xs text-muted">
              Ders kartından doğrudan istediğin üniteye (Ü1, Ü2, …) geçebilirsin.
            </p>
          </div>
          <div style={{ position: 'relative', minWidth: 'min(100%, 18rem)' }}>
            <label htmlFor="home-subject-search" className="sr-only">
              Ders veya ünite ara
            </label>
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                insetInlineStart: '0.75rem',
                insetBlockStart: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)',
                pointerEvents: 'none',
                display: 'inline-flex',
              }}
            >
              <IconSearch size={15} />
            </span>
            <input
              id="home-subject-search"
              type="search"
              className="ds-input"
              style={{ paddingInlineStart: '2.25rem' }}
              placeholder="Ders, ünite veya konu ara..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <div className="ds-panel">
            <div className="cluster-sm" role="status" aria-live="polite">
              <span className="ds-spinner" aria-hidden="true" />
              <span className="text-sm text-muted">
                {activeGrade}. sınıf müfredatı yükleniyor...
              </span>
            </div>
          </div>
        ) : filteredSubjects.length === 0 ? (
          <EmptyState
            compact
            title="Eşleşen ders veya ünite bulunamadı"
            description={`"${searchQuery}" aramasına uygun bir başlık yok. Aramayı temizleyip tüm ${activeGrade}. sınıf derslerini görebilirsin.`}
            action={
              <Button variant="secondary" size="sm" onClick={() => setSearchQuery('')}>
                Aramayı Temizle
              </Button>
            }
          />
        ) : (
          <div className="grid-auto">
            {filteredSubjects.map((subject, idx) => {
              const slug = subjectIdToSlug(subject.id);
              const allTopics = subject.units.flatMap((u) => u.topics);
              const doneTopics = allTopics.filter((t) => understoodSet.has(t.id)).length;
              const progressPct =
                allTopics.length > 0
                  ? Math.round((doneTopics / allTopics.length) * 100)
                  : 0;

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
                          {subject.grade === 11 ? (
                            <Badge tone="neutral">{TRACK_LABELS[subject.track]}</Badge>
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
                        value={progressPct}
                        size={44}
                        tone={progressPct === 100 ? 'success' : 'accent'}
                        ariaLabel={`${subject.name} konu ilerlemesi yüzde ${progressPct}`}
                      />
                    </div>

                    <p className="text-xs text-muted tabular-nums">
                      {subject.units.length} ünite · {doneTopics}/{allTopics.length} konu ·{' '}
                      {subject.questions.length} soru · {subject.flashcards.length} kart
                    </p>

                    {/* Segmented Chapter Track */}
                    <div
                      className="ds-segment-bar"
                      aria-label={`${subject.name} ünite ilerlemesi`}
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

                    {/* Clickable Ü1..Ün Pills */}
                    <div
                      className="ds-unit-pills"
                      aria-label={`${subject.name} ünite kısayolları`}
                    >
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
                        className="ds-btn ds-btn--ghost ds-btn--sm"
                        style={{ paddingInline: 0, color: 'var(--text)' }}
                      >
                        <span>Derse git</span>
                        <IconArrowRight size={14} />
                      </Link>
                      <Link
                        to={`/soru-bankasi?grade=${subject.grade}&subject=${subject.id}`}
                        className="ds-btn ds-btn--secondary ds-btn--sm"
                      >
                        Test çöz
                      </Link>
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

export function HomePage() {
  const { preferences } = useStorage();
  if (!preferences.profile.onboarded) {
    return <LandingPage />;
  }
  return <CampusDashboard />;
}

export default HomePage;
