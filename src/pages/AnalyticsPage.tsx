import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Badge,
  Button,
  EmptyState,
  IconAlertTriangle,
  IconBarChart,
  IconCheck,
  IconClock,
  IconFlame,
  IconPrinter,
  IconTrophy,
  type BadgeTone,
} from '../components/ui';
import { getAllAdaptiveRatings } from '../engines/adaptive';
import {
  analyzeStudyTelemetryWithByok,
  ByokRateLimitError,
  pickNextFreeFallbackModel,
} from '../engines/byokAi';
import {
  computePomodoroStats,
  getAllPomodoroSessions,
} from '../engines/pomodoro';
import type { MasteryBand } from '../engines/telemetry';
import { useStorage, useTelemetry } from '../hooks';
import { usePageSeo } from '../seo';
import { SUBJECT_LABELS } from '../seo/meta';
import { formatLocalDateKey, getAllItems } from '../storage';
import type {
  AdaptiveRating,
  AnalyticsCoachSummary,
  DifficultyTier,
  ExamSession,
  Grade,
  PomodoroSession,
  SubjectId,
} from '../types';

type GradeFilter = 'all' | Grade;
type SubjectFilter = 'all' | SubjectId;

const BAND_META: Record<MasteryBand, { label: string; tone: BadgeTone }> = {
  kritik: { label: 'Kritik', tone: 'danger' },
  gelismeli: { label: 'Gelişmeli', tone: 'warn' },
  iyi: { label: 'İyi', tone: 'accent' },
  ustun: { label: 'Üstün', tone: 'success' },
};

const TIER_LABELS: Record<DifficultyTier, { label: string; tone: BadgeTone }> = {
  kazanim: { label: 'Kazanım', tone: 'neutral' },
  standart: { label: 'Standart', tone: 'accent' },
  yeni_nesil: { label: 'Yeni Nesil', tone: 'warn' },
  derece: { label: 'Derece', tone: 'success' },
};

const ALL_SUBJECTS = Object.keys(SUBJECT_LABELS) as SubjectId[];

function formatSeconds(ms: number): string {
  return `${Math.round(ms / 1000)} sn`;
}

function formatDate(iso?: string): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('tr-TR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function InlineSvgBar({
  percent,
  colorVar,
  label,
}: {
  percent: number;
  colorVar: string;
  label: string;
}) {
  const clamped = Math.max(0, Math.min(100, Math.round(percent)));
  return (
    <svg
      width="100%"
      height="8"
      viewBox="0 0 100 8"
      preserveAspectRatio="none"
      role="img"
      aria-label={label}
      style={{ borderRadius: '9999px', overflow: 'hidden' }}
    >
      <rect x="0" y="0" width="100" height="8" fill="var(--surface-2)" />
      <rect x="0" y="0" width={clamped} height="8" fill={colorVar} />
    </svg>
  );
}

export function AnalyticsPage() {
  const meta = usePageSeo('/analiz');
  const { preferences, last28DaysActivity, streakStats } = useStorage();

  const [gradeFilter, setGradeFilter] = useState<GradeFilter>('all');
  const [subjectFilter, setSubjectFilter] = useState<SubjectFilter>('all');

  const { xray, isLoading: telemetryLoading } = useTelemetry({
    grade: gradeFilter === 'all' ? undefined : gradeFilter,
    subjectId: subjectFilter === 'all' ? undefined : subjectFilter,
    weakestLimit: 10,
  });

  const [adaptiveRatings, setAdaptiveRatings] = useState<AdaptiveRating[]>([]);
  const [examSessions, setExamSessions] = useState<ExamSession[]>([]);
  const [pomodoroSessions, setPomodoroSessions] = useState<PomodoroSession[]>(
    [],
  );
  const [isLoadingExtras, setIsLoadingExtras] = useState(true);
  const [coachSummary, setCoachSummary] = useState<AnalyticsCoachSummary | null>(
    null,
  );
  const [coachLoading, setCoachLoading] = useState(false);
  const [coachError, setCoachError] = useState<string | null>(null);
  const [coachRateLimitedModel, setCoachRateLimitedModel] = useState<
    string | null
  >(null);
  const [coachPromptCopied, setCoachPromptCopied] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setIsLoadingExtras(true);
    void Promise.all([
      getAllAdaptiveRatings(),
      getAllItems('examSessions'),
      getAllPomodoroSessions(),
    ])
      .then(([ratings, exams, pomos]) => {
        if (cancelled) return;
        setAdaptiveRatings(ratings);
        setExamSessions(exams);
        setPomodoroSessions(pomos);
      })
      .finally(() => {
        if (!cancelled) setIsLoadingExtras(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const pomodoroStats = useMemo(
    () => computePomodoroStats(pomodoroSessions),
    [pomodoroSessions],
  );

  const filteredRatings = useMemo(() => {
    return adaptiveRatings
      .filter((r) => {
        if (gradeFilter !== 'all' && r.grade !== gradeFilter) return false;
        if (subjectFilter !== 'all' && r.subjectId !== subjectFilter) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (Boolean(a.topicId) !== Boolean(b.topicId)) {
          return a.topicId ? 1 : -1;
        }
        return b.rating - a.rating;
      });
  }, [adaptiveRatings, gradeFilter, subjectFilter]);

  const completedExams = useMemo(() => {
    return examSessions
      .filter((session) => {
        if (gradeFilter !== 'all' && session.config.grade !== gradeFilter) {
          return false;
        }
        return session.status === 'completed';
      })
      .sort((a, b) =>
        (b.completedAt ?? b.startedAt).localeCompare(
          a.completedAt ?? a.startedAt,
        ),
      );
  }, [examSessions, gradeFilter]);

  const last14Days = useMemo(() => {
    const slice = last28DaysActivity.slice(-14);
    const maxCount = Math.max(1, ...slice.map((c) => c.count));
    return slice.map((cell) => ({
      ...cell,
      heightPct:
        cell.count > 0 ? Math.max(12, Math.round((cell.count / maxCount) * 100)) : 5,
      dayLabel: cell.date.slice(8, 10),
    }));
  }, [last28DaysActivity]);

  const todayKey = useMemo(() => formatLocalDateKey(new Date()), []);

  const switchTotal =
    xray.switchSummary.correctToWrong +
    xray.switchSummary.wrongToCorrect +
    xray.switchSummary.wrongToWrong;

  const c2wPct =
    switchTotal > 0
      ? Math.round((xray.switchSummary.correctToWrong / switchTotal) * 100)
      : 0;
  const w2cPct =
    switchTotal > 0
      ? Math.round((xray.switchSummary.wrongToCorrect / switchTotal) * 100)
      : 0;
  const w2wPct =
    switchTotal > 0 ? Math.max(0, 100 - c2wPct - w2cPct) : 0;

  const studentName =
    preferences.profile.mode === 'named'
      ? [preferences.profile.firstName, preferences.profile.lastName]
          .filter(Boolean)
          .join(' ')
      : 'Konuk Öğrenci';

  const handleRunCoachAnalysis = async (overrideModel?: string) => {
    setCoachLoading(true);
    setCoachError(null);
    setCoachRateLimitedModel(null);
    setCoachPromptCopied(false);
    try {
      const switchRatePercent =
        xray.totalAttempts > 0
          ? Math.round((switchTotal / xray.totalAttempts) * 100)
          : 0;
      const weakKazanimlar = xray.weakestKazanimlar.slice(0, 3).map((k) => ({
        code: k.kazanimCode ?? k.topicId,
        subjectLabel: SUBJECT_LABELS[k.subjectId],
        accuracyPercent: k.accuracyPercent,
        attempts: k.total,
      }));
      const result = await analyzeStudyTelemetryWithByok(
        {
          grade: gradeFilter,
          totalSolved: xray.totalAttempts,
          accuracyPercent: xray.overallAccuracyPercent,
          avgTimeSec: Math.round(xray.averageTimeMs / 1000),
          switchRatePercent,
          wrongAfterSwitchCount: xray.switchSummary.correctToWrong,
          weakKazanimlar,
          recentExamNet: completedExams[0]?.summary?.net,
        },
        preferences.byokAi,
        undefined,
        overrideModel,
      );
      setCoachSummary(result);
    } catch (err) {
      if (err instanceof ByokRateLimitError) {
        setCoachRateLimitedModel(
          err.model ?? preferences.byokAi.model ?? 'openrouter/free',
        );
      }
      setCoachError(
        err instanceof Error
          ? err.message
          : 'Koç yorumu alınırken bir hata oluştu.',
      );
    } finally {
      setCoachLoading(false);
    }
  };

  const handleCopyCoachPrompt = async (rawPrompt: string) => {
    try {
      await navigator.clipboard.writeText(rawPrompt);
      setCoachPromptCopied(true);
    } catch {
      setCoachPromptCopied(false);
    }
  };

  return (
    <article className="stack-lg">
      {/* Print-only report header */}
      <div className="print-only">
        <strong>BozkırEdu Dershane · Çalışma Karnesi</strong> — {studentName} (
        {preferences.selectedGrade}. Sınıf) · {formatDate(new Date().toISOString())}
      </div>

      <header className="cluster-between">
        <div className="stack-xs">
          <h1>{meta.h1}</h1>
          <p className="text-muted prose">
            Kazanım bazlı doğruluk oranlarınızı, soru başı süre anomalilerinizi,
            şık değiştirme alışkanlığınızı ve uyarlamalı Elo seviyenizi tek
            karnede inceleyin.
          </p>
        </div>

        <Button
          variant="outline"
          className="no-print"
          leftIcon={<IconPrinter size={16} />}
          onClick={() => window.print()}
        >
          Çalışma Karnesini Yazdır
        </Button>
      </header>

      {/* Segmented Filter Panel */}
      <div className="ds-panel no-print">
        <div className="cluster-between">
          <div className="cluster-sm">
            <span className="ds-label">Sınıf</span>
            <div
              className="ds-segmented"
              role="group"
              aria-label="Sınıf filtresi"
            >
              {(['all', 9, 10, 11] as const).map((g) => (
                <button
                  key={String(g)}
                  type="button"
                  className="ds-segmented-btn"
                  aria-pressed={gradeFilter === g}
                  onClick={() => setGradeFilter(g)}
                >
                  {g === 'all' ? 'Tümü' : `${g}. Sınıf`}
                </button>
              ))}
            </div>
          </div>

          <div className="cluster-sm">
            <label htmlFor="analytics-subject-select" className="ds-label">
              Ders
            </label>
            <select
              id="analytics-subject-select"
              className="ds-select"
              style={{ width: 'auto', minWidth: '13rem' }}
              value={subjectFilter}
              onChange={(e) =>
                setSubjectFilter(e.target.value as SubjectFilter)
              }
            >
              <option value="all">Tüm Dersler</option>
              {ALL_SUBJECTS.map((subId) => (
                <option key={subId} value={subId}>
                  {SUBJECT_LABELS[subId]}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* 7+5 Bento Hero: KPIs + 14-Day Tempo Bar Chart | 28-Day Heatmap */}
      <section className="ds-bento-hero ds-panel-enter print-break-avoid">
        <div className="ds-panel stack">
          <div className="cluster-between">
            <div className="cluster-sm">
              <IconBarChart size={18} />
              <h2 style={{ fontSize: 'var(--text-lg)' }}>Çalışma Karnesi Özeti</h2>
            </div>
            <Badge tone="neutral">{studentName}</Badge>
          </div>

          <div className="ds-stat-strip">
            <div className="ds-stat-item">
              <span className="ds-stat-label">Toplam Çözülen Soru</span>
              <span className="ds-stat-value tabular-nums">
                {xray.totalAttempts}
              </span>
              <span className="ds-stat-delta tabular-nums">
                Ort. süre: {formatSeconds(xray.averageTimeMs)}
              </span>
            </div>
            <div className="ds-stat-item">
              <span className="ds-stat-label">Doğruluk Oranı</span>
              <span className="ds-stat-value tabular-nums">
                %{xray.overallAccuracyPercent}
              </span>
              <span className="ds-stat-delta tabular-nums">
                {xray.speedAnomalyCount > 0
                  ? `${xray.speedAnomalyCount} hız anomalisi`
                  : 'Süre dengesi normal'}
              </span>
            </div>
            <div className="ds-stat-item">
              <span className="ds-stat-label">Ardışık Gün Serisi</span>
              <div className="cluster-sm">
                <IconFlame size={18} style={{ color: 'var(--accent)' }} />
                <span className="ds-stat-value tabular-nums">
                  {streakStats.currentStreak} gün
                </span>
              </div>
              <span className="ds-stat-delta tabular-nums">
                En uzun: {streakStats.longestStreak} gün
              </span>
            </div>
            <div className="ds-stat-item">
              <span className="ds-stat-label">Aktif Pomodoro</span>
              <div className="cluster-sm">
                <IconClock size={18} style={{ color: 'var(--accent)' }} />
                <span className="ds-stat-value tabular-nums">
                  {pomodoroStats.totalFocusMinutes} dk
                </span>
              </div>
              <span className="ds-stat-delta tabular-nums">
                {pomodoroStats.completedWorkSessions} oturum
              </span>
            </div>
          </div>

          {/* 14-Day Study Bar Chart */}
          <div className="stack-xs">
            <div className="cluster-between">
              <span className="ds-label">Son 14 Gün Çalışma Temposu</span>
              <span className="text-xs text-muted tabular-nums">
                Bugün: {streakStats.todayCount} adım
              </span>
            </div>
            <div
              className="ds-bar-chart"
              role="img"
              aria-label="Son 14 günlük çalışma yoğunluğu çubuk grafiği"
            >
              {last14Days.map((day) => (
                <div
                  key={day.date}
                  className="ds-bar-col"
                  title={`${day.date}: ${day.count} etkinlik`}
                >
                  <div
                    className="ds-bar-fill"
                    style={{
                      height: `${day.heightPct}%`,
                      opacity: day.count > 0 ? 1 : 0.22,
                    }}
                  />
                  <span className="text-xs text-muted tabular-nums">
                    {day.dayLabel}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: 28-Day Heatmap + Option Switch Summary */}
        <div className="ds-panel stack">
          <div className="stack-xs">
            <h2 style={{ fontSize: 'var(--text-lg)' }}>
              28 Günlük Isı Haritası
            </h2>
            <p className="text-xs text-muted">
              Her kare bir günü, yoğunluk o günkü çalışma adımını gösterir.
            </p>
          </div>

          <div className="ds-heatmap">
            <div
              className="ds-heatmap-grid"
              role="grid"
              aria-label="Son 28 günlük çalışma yoğunluğu"
            >
              {last28DaysActivity.map((cell) => (
                <div
                  key={cell.date}
                  className={[
                    'ds-heatmap-cell',
                    cell.date === todayKey ? 'is-today' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  data-level={cell.level}
                  title={`${cell.date}: ${cell.count} etkinlik`}
                  aria-label={`${cell.date}: ${cell.count} çalışma etkinliği`}
                />
              ))}
            </div>
            <div className="cluster-between text-xs text-muted">
              <span>28 gün önce</span>
              <div className="cluster-sm">
                <span>Az</span>
                {([0, 1, 2, 3, 4] as const).map((lvl) => (
                  <span
                    key={lvl}
                    className="ds-heatmap-cell"
                    data-level={lvl}
                    style={{
                      width: '0.875rem',
                      height: '0.875rem',
                      minHeight: 0,
                    }}
                    aria-hidden="true"
                  />
                ))}
                <span>Yoğun</span>
              </div>
              <span>Bugün</span>
            </div>
          </div>

          {/* Option-Switch Diagnostic */}
          <div
            className="stack-sm"
            style={{
              paddingTop: 'var(--space-3)',
              borderTop: '1px solid var(--border)',
            }}
          >
            <span className="ds-label">Şık Değiştirme Teşhisi</span>
            {switchTotal === 0 ? (
              <p className="text-xs text-muted">
                Henüz şık değiştirme kaydı oluşmadı. Deneme sınavı çözdükçe ilk
                sezgi doğruluğunuz burada görünür.
              </p>
            ) : (
              <>
                <svg
                  width="100%"
                  height="16"
                  viewBox="0 0 100 16"
                  preserveAspectRatio="none"
                  role="img"
                  aria-label={`Doğrudan yanlışa yüzde ${c2wPct}, yanlıştan doğruya yüzde ${w2cPct}, yanlıştan yanlışa yüzde ${w2wPct}`}
                  style={{ borderRadius: 'var(--radius-xs)', overflow: 'hidden' }}
                >
                  <rect x="0" y="0" width={c2wPct} height="16" fill="var(--danger)" />
                  <rect
                    x={c2wPct}
                    y="0"
                    width={w2cPct}
                    height="16"
                    fill="var(--success)"
                  />
                  <rect
                    x={c2wPct + w2cPct}
                    y="0"
                    width={w2wPct}
                    height="16"
                    fill="var(--border-strong)"
                  />
                </svg>

                <div className="ds-ledger tabular-nums">
                  <div className="ds-ledger-row">
                    <Badge tone="danger" dot>
                      Doğrudan Yanlışa
                    </Badge>
                    <strong>
                      {xray.switchSummary.correctToWrong} kez (%{c2wPct})
                    </strong>
                  </div>
                  <div className="ds-ledger-row">
                    <Badge tone="success" dot>
                      Yanlıştan Doğruya
                    </Badge>
                    <strong>
                      {xray.switchSummary.wrongToCorrect} kez (%{w2cPct})
                    </strong>
                  </div>
                  <div className="ds-ledger-row">
                    <Badge tone="neutral" dot>
                      Yanlıştan Yanlışa
                    </Badge>
                    <strong>
                      {xray.switchSummary.wrongToWrong} kez (%{w2wPct})
                    </strong>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Kazanım Röntgeni Ledger Panel */}
      <section
        aria-labelledby="kazanim-rontgeni-baslik"
        className="ds-panel stack-sm"
      >
        <div className="cluster-between">
          <div className="stack-xs">
            <h2
              id="kazanim-rontgeni-baslik"
              style={{ fontSize: 'var(--text-lg)' }}
            >
              Kazanım Röntgeni
            </h2>
            <p className="text-xs text-muted">
              En düşük doğruluk oranına sahip kazanımlar en üstte sıralanır. 150
              saniyeyi aşan sorular hız anomalisi olarak işaretlenir.
            </p>
          </div>
          <span className="ds-course-code tabular-nums">
            {xray.byKazanim.length} kazanım
          </span>
        </div>

        {telemetryLoading ? (
          <div className="cluster-sm">
            <span className="ds-spinner" aria-hidden="true" />
            <span className="text-sm text-muted">
              Kazanım verileri analiz ediliyor...
            </span>
          </div>
        ) : xray.byKazanim.length === 0 ? (
          <EmptyState
            compact
            icon={<IconBarChart size={22} />}
            title="Kazanım röntgeni için henüz soru verisi yok"
            description="Soru bankasında veya deneme sınavlarında soru çözdüğünüzde kazanım koduna göre doğruluk, süre ve şık değiştirme röntgeni burada oluşur."
            action={
              <Link to="/deneme" className="ds-btn ds-btn--primary">
                Deneme Sınavı Çöz
              </Link>
            }
            secondaryAction={
              <Link to="/soru-bankasi" className="ds-btn ds-btn--outline">
                Soru Bankasına Git
              </Link>
            }
          />
        ) : (
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Kazanım Kodu</th>
                  <th>Ders / Konu</th>
                  <th>Soru (D/Y/B)</th>
                  <th style={{ minWidth: '10rem' }}>Doğruluk</th>
                  <th>Ort. Süre</th>
                  <th>Şık Değiştirme</th>
                </tr>
              </thead>
              <tbody>
                {xray.byKazanim.map((item) => {
                  const band = BAND_META[item.masteryBand];
                  const hasSpeedIssue =
                    item.speedAnomalyCount > 0 || item.avgTimeMs > 150_000;
                  const barColor =
                    item.masteryBand === 'kritik'
                      ? 'var(--danger)'
                      : item.masteryBand === 'gelismeli'
                        ? 'var(--warn)'
                        : item.masteryBand === 'ustun'
                          ? 'var(--success)'
                          : 'var(--accent)';

                  return (
                    <tr key={item.key}>
                      <td>
                        <span className="ds-course-code">
                          {item.kazanimCode ?? item.key}
                        </span>
                      </td>
                      <td>
                        <div className="stack-xs">
                          <strong>{SUBJECT_LABELS[item.subjectId]}</strong>
                          <span className="text-xs text-muted">
                            {item.topicId}
                          </span>
                        </div>
                      </td>
                      <td className="tabular-nums">
                        {item.total} ({item.correct}/{item.wrong}/{item.blank})
                      </td>
                      <td>
                        <div className="stack-xs">
                          <div className="cluster-between">
                            <span className="tabular-nums">
                              %{item.accuracyPercent}
                            </span>
                            <Badge tone={band.tone}>{band.label}</Badge>
                          </div>
                          <InlineSvgBar
                            percent={item.accuracyPercent}
                            colorVar={barColor}
                            label={`Doğruluk yüzde ${item.accuracyPercent}`}
                          />
                        </div>
                      </td>
                      <td className="tabular-nums">
                        <div className="cluster-sm">
                          <span>{formatSeconds(item.avgTimeMs)}</span>
                          {hasSpeedIssue ? (
                            <Badge
                              tone="warn"
                              icon={<IconAlertTriangle size={12} />}
                            >
                              {item.speedAnomalyCount > 0
                                ? `>150 sn (${item.speedAnomalyCount})`
                                : '>150 sn'}
                            </Badge>
                          ) : null}
                        </div>
                      </td>
                      <td className="tabular-nums">
                        <div className="cluster-sm">
                          <Badge
                            tone={
                              item.correctToWrongSwitches > 0
                                ? 'danger'
                                : 'neutral'
                            }
                          >
                            D→Y: {item.correctToWrongSwitches}
                          </Badge>
                          <Badge
                            tone={
                              item.wrongToCorrectSwitches > 0
                                ? 'success'
                                : 'neutral'
                            }
                          >
                            Y→D: {item.wrongToCorrectSwitches}
                          </Badge>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Adaptive Elo Ratings Ledger */}
      <section
        aria-labelledby="elo-baslik"
        className="ds-panel stack-sm print-break-avoid"
      >
        <div className="cluster-between">
          <div className="stack-xs">
            <h2 id="elo-baslik" style={{ fontSize: 'var(--text-lg)' }}>
              Uyarlamalı Elo Derecelendirmesi
            </h2>
            <p className="text-xs text-muted">
              Çözdüğünüz soruların zorluk düzeyine göre ders ve konu bazlı
              yeterlilik puanınız (500–2200) ve önerilen kademe.
            </p>
          </div>
          <span className="ds-course-code tabular-nums">
            {filteredRatings.length} derecelendirme
          </span>
        </div>

        {isLoadingExtras ? (
          <span className="text-sm text-muted">Elo kayıtları yükleniyor...</span>
        ) : filteredRatings.length === 0 ? (
          <EmptyState
            compact
            icon={<IconTrophy size={22} />}
            title="Henüz uyarlamalı Elo puanı hesaplanmadı"
            description="Soru bankası veya sarmal deneme tamamladığınızda ders bazlı Elo puanınız ve önerilen zorluk seviyeniz otomatik güncellenir."
          />
        ) : (
          <div className="ds-ledger">
            {filteredRatings.map((item) => {
              const tier = TIER_LABELS[item.recommendedTier];
              const pct = Math.round(((item.rating - 500) / (2200 - 500)) * 100);
              return (
                <div
                  key={item.id}
                  className="ds-ledger-row"
                  style={{ flexWrap: 'wrap' }}
                >
                  <div className="stack-xs" style={{ flex: '1 1 14rem' }}>
                    <div className="cluster-sm">
                      <span className="ds-course-code">{item.grade}. Sınıf</span>
                      <strong>{SUBJECT_LABELS[item.subjectId]}</strong>
                      {item.topicId ? (
                        <span className="text-xs text-muted">
                          · {item.topicId}
                        </span>
                      ) : null}
                    </div>
                    <InlineSvgBar
                      percent={pct}
                      colorVar="var(--accent)"
                      label={`Elo ${item.rating}`}
                    />
                  </div>
                  <div className="cluster-sm tabular-nums">
                    <strong>Elo {item.rating}</strong>
                    <span className="text-xs text-muted">
                      ±{item.rd} RD · {item.samples} soru
                    </span>
                    <Badge tone={tier.tone}>Öneri: {tier.label}</Badge>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Optional BYOK Study Coach Summary (Anonymous Telemetry Only) */}
      <section
        aria-labelledby="byok-koc-baslik"
        className="ds-panel stack-sm no-print"
      >
        <div className="cluster-between">
          <div className="stack-xs">
            <h2 id="byok-koc-baslik" style={{ fontSize: 'var(--text-lg)' }}>
              Kazanım Röntgeni Koç Yorumu (İsteğe Bağlı BYOK)
            </h2>
            <p className="text-xs text-muted">
              Ad, soyad veya okul bilgisi gönderilmez; yalnızca anonim doğruluk,
              süre ve en zayıf 3 kazanım kodu üzerinden 3 günlük telafi planı
              üretilir.
            </p>
          </div>
          <div className="cluster-sm">
            <Button
              size="sm"
              variant="primary"
              isLoading={coachLoading}
              onClick={() => void handleRunCoachAnalysis()}
            >
              {preferences.byokAi.provider === 'none'
                ? 'Anonim İstemi Hazırla'
                : '3 Günlük Telafi Planı Çıkar'}
            </Button>
            {preferences.byokAi.provider === 'none' ? (
              <Link to="/ayarlar" className="ds-btn ds-btn--ghost ds-btn--sm">
                OpenRouter (:free) Bağla
              </Link>
            ) : null}
          </div>
        </div>

        {coachError ? (
          <div
            className="ds-callout ds-callout--danger stack-xs"
            role="alert"
          >
            <p className="text-xs">{coachError}</p>
            {coachRateLimitedModel &&
            preferences.byokAi.provider === 'openrouter' ? (
              <div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    const fallback = pickNextFreeFallbackModel(
                      coachRateLimitedModel,
                    );
                    if (fallback) {
                      void handleRunCoachAnalysis(fallback);
                    }
                  }}
                >
                  Başka :free Modelle Tekrar Dene
                </Button>
              </div>
            ) : null}
          </div>
        ) : null}

        {coachSummary ? (
          <div className="stack-sm">
            <p className="text-sm" style={{ fontWeight: 600 }}>
              {coachSummary.headline}
            </p>

            {coachSummary.focusAreas.length > 0 ? (
              <div className="stack-xs">
                <span className="ds-label">Öncelikli Odak Alanları</span>
                <div className="cluster-sm">
                  {coachSummary.focusAreas.map((area, idx) => (
                    <Badge key={idx} tone="accent">
                      {area}
                    </Badge>
                  ))}
                </div>
              </div>
            ) : null}

            {coachSummary.threeDayPlan.length > 0 ? (
              <div className="ds-ledger">
                {coachSummary.threeDayPlan.map((step, idx) => (
                  <div key={idx} className="ds-ledger-row">
                    <div className="cluster-sm min-w-0">
                      <span className="ds-course-code">GÜN {idx + 1}</span>
                      <span className="text-sm">{step}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : null}

            <div className="cluster-between text-xs text-muted">
              <span>
                {coachSummary.model
                  ? `Model: ${coachSummary.model}`
                  : 'Anonim istem hazırlandı'}
              </span>
              <Button
                size="sm"
                variant="ghost"
                onClick={() =>
                  void handleCopyCoachPrompt(coachSummary.rawPrompt)
                }
              >
                {coachPromptCopied
                  ? 'İstem Kopyalandı'
                  : 'Anonim İstemi Kopyala'}
              </Button>
            </div>
          </div>
        ) : null}
      </section>

      {/* Past Exam Sessions Ledger */}
      <section
        aria-labelledby="deneme-gecmis-baslik"
        className="ds-panel stack-sm"
      >
        <div className="cluster-between">
          <h2 id="deneme-gecmis-baslik" style={{ fontSize: 'var(--text-lg)' }}>
            Geçmiş Deneme Sınavları
          </h2>
          <span className="ds-course-code tabular-nums">
            {completedExams.length} sınav
          </span>
        </div>

        {completedExams.length === 0 ? (
          <EmptyState
            compact
            icon={<IconCheck size={22} />}
            title="Tamamlanmış deneme sınavı bulunmuyor"
            description="Sarmal veya özel deneme tamamladığınızda net, doğruluk ve tarih geçmişiniz burada listelenir."
            action={
              <Link to="/deneme" className="ds-btn ds-btn--outline ds-btn--sm">
                Yeni Deneme Başlat
              </Link>
            }
          />
        ) : (
          <div className="ds-ledger">
            {completedExams.map((session) => {
              const sum = session.summary;
              return (
                <div
                  key={session.id}
                  className="ds-ledger-row"
                  style={{ flexWrap: 'wrap' }}
                >
                  <div className="stack-xs min-w-0">
                    <div className="cluster-sm">
                      <strong>{session.config.title}</strong>
                      <span className="ds-course-code">
                        {session.config.grade}. Sınıf
                      </span>
                    </div>
                    <span className="text-xs text-muted tabular-nums">
                      {formatDate(session.completedAt ?? session.startedAt)}
                    </span>
                  </div>
                  <div className="cluster-sm tabular-nums">
                    <span className="text-xs text-muted">
                      D/Y/B:{' '}
                      {sum
                        ? `${sum.correct}/${sum.wrong}/${sum.blank}`
                        : '—'}
                    </span>
                    <Badge tone="accent">{sum ? `${sum.net} net` : '—'}</Badge>
                    <Badge tone="success">
                      {sum ? `%${sum.accuracyPercent}` : '—'}
                    </Badge>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </article>
  );
}

export default AnalyticsPage;
