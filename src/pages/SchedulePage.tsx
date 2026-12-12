import { useMemo, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  Badge,
  Button,
  EmptyState,
  IconAlertTriangle,
  IconBookOpen,
  IconCalendar,
  IconFileText,
  IconPenTool,
  IconTrash,
} from '../components/ui';
import { useStorage } from '../hooks';
import {
  GRADE_SUBJECT_IDS,
  SUBJECT_LABELS,
  subjectIdToSlug,
  usePageSeo,
} from '../seo';
import type { ExamScheduleItem, Grade, SubjectId } from '../types';

const QUICK_TITLES = [
  '1. Dönem 1. Yazılı',
  '1. Dönem 2. Yazılı',
  '2. Dönem 1. Yazılı',
  '2. Dönem 2. Yazılı',
] as const;

function getTodayDateISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getDefaultExamDateISO(): string {
  const date = new Date();
  date.setDate(date.getDate() + 7);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function computeDaysUntil(dateISO: string): number {
  const [y, m, d] = dateISO.slice(0, 10).split('-').map(Number);
  const now = new Date();
  const todayUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const targetUtc = Date.UTC(y || now.getFullYear(), (m || 1) - 1, d || 1);
  return Math.round((targetUtc - todayUtc) / 86_400_000);
}

function formatLongDateTR(dateISO: string): string {
  const [y, m, d] = dateISO.slice(0, 10).split('-').map(Number);
  if (!y || !m || !d) return dateISO;
  return new Date(y, m - 1, d).toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    weekday: 'short',
  });
}

function getCountdownBadge(daysUntil: number): {
  label: string;
  tone: 'danger' | 'warn' | 'accent' | 'neutral';
  urgent: boolean;
} {
  if (daysUntil < 0) {
    return {
      label: `${Math.abs(daysUntil)} gün önce geçti`,
      tone: 'neutral',
      urgent: false,
    };
  }
  if (daysUntil === 0) {
    return { label: 'Bugün', tone: 'danger', urgent: true };
  }
  if (daysUntil === 1) {
    return { label: 'Yarın', tone: 'danger', urgent: true };
  }
  if (daysUntil <= 3) {
    return { label: `${daysUntil} gün kaldı`, tone: 'danger', urgent: true };
  }
  if (daysUntil <= 7) {
    return { label: `${daysUntil} gün kaldı`, tone: 'warn', urgent: false };
  }
  return { label: `${daysUntil} gün kaldı`, tone: 'accent', urgent: false };
}

export function SchedulePage() {
  const meta = usePageSeo('/takvim');
  const { preferences, saveExamScheduleItem, deleteExamScheduleItem } = useStorage();

  const [title, setTitle] = useState('1. Dönem 1. Yazılı');
  const [grade, setGrade] = useState<Grade>(preferences.selectedGrade);
  const [subjectId, setSubjectId] = useState<SubjectId>('matematik');
  const [dateISO, setDateISO] = useState<string>(() => getDefaultExamDateISO());
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [gradeFilter, setGradeFilter] = useState<Grade | 'all'>('all');

  const availableSubjects = GRADE_SUBJECT_IDS[grade];

  const handleGradeChange = (nextGrade: Grade) => {
    setGrade(nextGrade);
    if (!GRADE_SUBJECT_IDS[nextGrade].includes(subjectId)) {
      setSubjectId(GRADE_SUBJECT_IDS[nextGrade][0] ?? 'matematik');
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle) {
      setError('Yazılı başlığı boş bırakılamaz.');
      return;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateISO)) {
      setError('Geçerli bir sınav tarihi seçmelisin.');
      return;
    }
    setError(null);

    const id = `exam-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const newItem: ExamScheduleItem = {
      id,
      title: cleanTitle,
      grade,
      subjectId,
      dateISO,
      notes: notes.trim() || undefined,
    };
    saveExamScheduleItem(newItem);
    setNotes('');
  };

  const categorized = useMemo(() => {
    const filtered = preferences.examSchedule.filter(
      (item) => gradeFilter === 'all' || item.grade === gradeFilter,
    );
    const enriched = filtered.map((item) => ({
      item,
      daysUntil: computeDaysUntil(item.dateISO),
    }));

    const upcoming = enriched
      .filter((e) => e.daysUntil >= 0)
      .sort((a, b) => a.daysUntil - b.daysUntil);
    const past = enriched
      .filter((e) => e.daysUntil < 0)
      .sort((a, b) => b.daysUntil - a.daysUntil);

    const urgentItems = upcoming.filter((e) => e.daysUntil <= 3);
    return { upcoming, past, urgentItems };
  }, [preferences.examSchedule, gradeFilter]);

  const renderExamRow = (
    entry: { item: ExamScheduleItem; daysUntil: number },
    isLast: boolean,
  ) => {
    const { item, daysUntil } = entry;
    const badge = getCountdownBadge(daysUntil);
    const slug = subjectIdToSlug(item.subjectId);

    return (
      <div
        key={item.id}
        className="stack-sm"
        style={{
          paddingBlock: 'var(--space-4)',
          borderBlockEnd: isLast ? 0 : '1px solid var(--border)',
        }}
      >
        <div className="cluster-between" style={{ alignItems: 'flex-start' }}>
          <div className="stack-xs min-w-0">
            <div className="cluster-sm">
              <Badge tone={badge.tone} dot={badge.urgent} size="md">
                <span className="tabular-nums">{badge.label}</span>
              </Badge>
              <span className="ds-course-code">{item.grade}. SINIF</span>
              <Badge tone="neutral">{SUBJECT_LABELS[item.subjectId]}</Badge>
            </div>
            <h3 style={{ fontSize: 'var(--text-lg)' }}>{item.title}</h3>
            <time dateTime={item.dateISO} className="text-sm text-muted">
              {formatLongDateTR(item.dateISO)}
            </time>
            {item.notes ? <p className="text-sm text-muted">{item.notes}</p> : null}
          </div>

          <Button
            variant="ghost"
            size="sm"
            iconOnly
            aria-label={`${item.title} sınavını takvimden sil`}
            title="Takvimden sil"
            onClick={() => deleteExamScheduleItem(item.id)}
          >
            <IconTrash size={15} />
          </Button>
        </div>

        <div className="cluster-sm">
          <Link
            to={`/yazili?grade=${item.grade}&subject=${item.subjectId}`}
            className="ds-btn ds-btn--primary ds-btn--sm"
          >
            <IconPenTool size={14} />
            <span>Açık Uçlu Yazılı Çöz</span>
          </Link>
          <Link
            to={`/ders/${item.grade}/${slug}`}
            className="ds-btn ds-btn--secondary ds-btn--sm"
          >
            <IconBookOpen size={14} />
            <span>Derse Çalış</span>
          </Link>
          <Link
            to={`/soru-bankasi?grade=${item.grade}&subject=${item.subjectId}`}
            className="ds-btn ds-btn--ghost ds-btn--sm"
          >
            <IconFileText size={14} />
            <span>Soru Bankası</span>
          </Link>
        </div>
      </div>
    );
  };

  const nextUrgent = categorized.urgentItems[0] ?? null;

  return (
    <article className="stack-lg ds-panel-enter">
      {/* Header Panel */}
      <section className="ds-panel stack-sm">
        <div className="cluster-between" style={{ alignItems: 'flex-start' }}>
          <div className="stack-xs">
            <div className="cluster-sm">
              <Badge tone="accent" size="md" icon={<IconCalendar size={14} />}>
                Yerel Sınav Planlayıcı
              </Badge>
              {categorized.urgentItems.length > 0 ? (
                <Badge
                  tone="danger"
                  dot
                  size="md"
                  icon={<IconAlertTriangle size={14} />}
                >
                  <span className="tabular-nums">
                    {categorized.urgentItems.length} acil yazılı (≤ 3 gün)
                  </span>
                </Badge>
              ) : null}
            </div>
            <h1>{meta.h1}</h1>
            <p className="text-sm text-muted prose">
              Okul yazılı tarihlerini kaydet, kalan günleri takip et ve tek tıkla ilgili dersin
              açık uçlu yazılı rubriklerine geç.
            </p>
          </div>

          <div className="ds-segmented" role="group" aria-label="Takvim sınıf filtresi">
            <button
              type="button"
              className="ds-segmented-btn"
              aria-pressed={gradeFilter === 'all'}
              onClick={() => setGradeFilter('all')}
            >
              Tümü
            </button>
            {([9, 10, 11] as const).map((g) => (
              <button
                key={g}
                type="button"
                className="ds-segmented-btn"
                aria-pressed={gradeFilter === g}
                onClick={() => setGradeFilter(g)}
              >
                {g}. Sınıf
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Urgent Exam Callout Banner (<= 3 days) */}
      {nextUrgent ? (
        <div className="ds-urgent-banner" role="region" aria-label="En yakın acil yazılı">
          <div className="cluster-sm">
            <Badge tone="danger" dot size="md" icon={<IconAlertTriangle size={14} />}>
              {getCountdownBadge(nextUrgent.daysUntil).label}
            </Badge>
            <div className="stack-xs">
              <strong className="text-sm">
                {nextUrgent.item.grade}. Sınıf {SUBJECT_LABELS[nextUrgent.item.subjectId]} ·{' '}
                {nextUrgent.item.title}
              </strong>
              <span className="text-xs text-muted">
                {formatLongDateTR(nextUrgent.item.dateISO)}
              </span>
            </div>
          </div>
          <div className="cluster-sm">
            <Link
              to={`/yazili?grade=${nextUrgent.item.grade}&subject=${nextUrgent.item.subjectId}`}
              className="ds-btn ds-btn--primary ds-btn--sm"
            >
              <IconPenTool size={14} />
              <span>Hemen Yazılı Çöz</span>
            </Link>
            <Link
              to={`/ders/${nextUrgent.item.grade}/${subjectIdToSlug(nextUrgent.item.subjectId)}`}
              className="ds-btn ds-btn--secondary ds-btn--sm"
            >
              Konu Tekrarı
            </Link>
          </div>
        </div>
      ) : null}

      <div className="split-layout">
        {/* Left: Sorted Exam Ledgers */}
        <div className="stack-lg min-w-0">
          <section className="ds-panel stack" aria-labelledby="upcoming-exams-heading">
            <div className="cluster-between">
              <h2 id="upcoming-exams-heading" style={{ fontSize: 'var(--text-xl)' }}>
                Yaklaşan Yazılılar ({categorized.upcoming.length})
              </h2>
              <span className="text-xs text-muted">
                Bugün: {formatLongDateTR(getTodayDateISO())}
              </span>
            </div>

            {categorized.upcoming.length === 0 ? (
              <EmptyState
                compact
                title="Henüz yaklaşan yazılı eklenmedi"
                description="Sağdaki formdan ilk okul yazılı tarihini ekle; ana sayfa geri sayım kartı da otomatik güncellensin."
              />
            ) : (
              <div className="ds-ledger">
                {categorized.upcoming.map((entry, idx) =>
                  renderExamRow(entry, idx === categorized.upcoming.length - 1),
                )}
              </div>
            )}
          </section>

          {categorized.past.length > 0 ? (
            <section className="ds-panel stack" aria-labelledby="past-exams-heading">
              <h2 id="past-exams-heading" style={{ fontSize: 'var(--text-lg)' }}>
                Geçmiş Yazılılar ({categorized.past.length})
              </h2>
              <div className="ds-ledger">
                {categorized.past.map((entry, idx) =>
                  renderExamRow(entry, idx === categorized.past.length - 1),
                )}
              </div>
            </section>
          ) : null}
        </div>

        {/* Right: Add Exam Panel */}
        <aside className="min-w-0">
          <section className="ds-panel stack" aria-labelledby="new-exam-heading">
            <div className="stack-xs">
              <h2 id="new-exam-heading" style={{ fontSize: 'var(--text-lg)' }}>
                Yeni Yazılı Ekle
              </h2>
              <p className="text-sm text-muted">
                Tarih ve ders seçerek geri sayımı başlat.
              </p>
            </div>

            <form className="stack" onSubmit={handleSubmit} noValidate>
              <div className="ds-field">
                <label htmlFor="schedule-title" className="ds-label">
                  Yazılı Başlığı
                </label>
                <input
                  id="schedule-title"
                  type="text"
                  className="ds-input"
                  maxLength={90}
                  aria-invalid={error ? 'true' : undefined}
                  aria-describedby={error ? 'schedule-form-error' : undefined}
                  placeholder="Örn. 1. Dönem 2. Yazılı"
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    if (error) setError(null);
                  }}
                />
                <div className="ds-unit-pills" aria-label="Hızlı başlık önerileri">
                  {QUICK_TITLES.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      className={title === preset ? 'ds-unit-pill is-active' : 'ds-unit-pill'}
                      onClick={() => setTitle(preset)}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid-2">
                <div className="ds-field">
                  <label htmlFor="schedule-grade" className="ds-label">
                    Sınıf
                  </label>
                  <select
                    id="schedule-grade"
                    className="ds-select"
                    value={grade}
                    onChange={(e) => handleGradeChange(Number(e.target.value) as Grade)}
                  >
                    <option value={9}>9. Sınıf</option>
                    <option value={10}>10. Sınıf</option>
                    <option value={11}>11. Sınıf</option>
                  </select>
                </div>

                <div className="ds-field">
                  <label htmlFor="schedule-subject" className="ds-label">
                    Ders
                  </label>
                  <select
                    id="schedule-subject"
                    className="ds-select"
                    value={subjectId}
                    onChange={(e) => setSubjectId(e.target.value as SubjectId)}
                  >
                    {availableSubjects.map((id) => (
                      <option key={id} value={id}>
                        {SUBJECT_LABELS[id]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="ds-field">
                <label htmlFor="schedule-date" className="ds-label">
                  Sınav Tarihi
                </label>
                <input
                  id="schedule-date"
                  type="date"
                  className="ds-input"
                  value={dateISO}
                  onChange={(e) => {
                    setDateISO(e.target.value);
                    if (error) setError(null);
                  }}
                />
              </div>

              <div className="ds-field">
                <label htmlFor="schedule-notes" className="ds-label">
                  Kapsam / Notlar <span className="text-muted">(isteğe bağlı)</span>
                </label>
                <textarea
                  id="schedule-notes"
                  className="ds-textarea"
                  rows={3}
                  maxLength={400}
                  placeholder="Örn. 1. ve 2. ünite dahil, grafik soruları çıkacak."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              {error ? (
                <span id="schedule-form-error" className="ds-error" role="alert">
                  {error}
                </span>
              ) : null}

              <Button
                type="submit"
                variant="primary"
                leftIcon={<IconCalendar size={16} />}
                fullWidth
              >
                Takvime Ekle
              </Button>
            </form>
          </section>
        </aside>
      </div>
    </article>
  );
}

export default SchedulePage;
