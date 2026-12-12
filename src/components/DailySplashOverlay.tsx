import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Badge,
  Button,
  IconArrowRight,
  IconCheck,
  IconClipboardCheck,
  IconClock,
  IconFlame,
  IconArchive,
  IconFileText,
  IconX,
} from './ui';
import { getDueErrorBoxEntries } from '../engines/errorBox';
import { useStorage } from '../hooks/useStorage';
import { formatLocalDateKey } from '../storage';
import type { DailyGoalSelection } from '../types';

interface GoalOption {
  id: string;
  label: string;
  desc: string;
  targetCount: number;
  route: string;
  icon: 'questions' | 'exam' | 'errorbox' | 'pomodoro';
}

const DAILY_GOAL_OPTIONS: readonly GoalOption[] = [
  {
    id: 'questions-15',
    label: '15 Soru Çöz',
    desc: 'Hızlı kazanım ve yeni nesil pratik',
    targetCount: 15,
    route: '/soru-bankasi',
    icon: 'questions',
  },
  {
    id: 'sarmal-exam',
    label: '1 Sarmal Deneme',
    desc: 'Süreli sınav ve YKS net ölçümü',
    targetCount: 20,
    route: '/deneme',
    icon: 'exam',
  },
  {
    id: 'error-box',
    label: 'Hata Kutusunu Temizle',
    desc: 'Bekleyen yanlışları FSRS ile kapat',
    targetCount: 10,
    route: '/hata-kutusu',
    icon: 'errorbox',
  },
  {
    id: 'pomodoro-2',
    label: '2 Pomodoro Odak (50 dk)',
    desc: 'Ortam sesiyle kesintisiz konu tekrarı',
    targetCount: 2,
    route: '/pomodoro',
    icon: 'pomodoro',
  },
];

function getYesterdayKey(now: Date): string {
  const prev = new Date(now);
  prev.setDate(prev.getDate() - 1);
  return formatLocalDateKey(prev);
}

function formatTodayTurkish(now: Date): string {
  try {
    return now.toLocaleDateString('tr-TR', {
      day: 'numeric',
      month: 'long',
      weekday: 'long',
    });
  } catch {
    return formatLocalDateKey(now);
  }
}

export function LogoFillLoader({
  logoSrc,
  label = 'BozkırEdu hazırlanıyor...',
}: {
  logoSrc: string;
  label?: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="ds-logo-fill-wrap" role="status" aria-live="polite">
      <div className="ds-logo-fill-stage" aria-hidden="true">
        {imgFailed ? (
          <>
            <span className="ds-logo-fill-text ds-logo-fill-base">
              <span>Bozkır</span>
              <em>Edu</em>
            </span>
            <span className="ds-logo-fill-text ds-logo-fill-ink">
              <span>Bozkır</span>
              <em>Edu</em>
            </span>
          </>
        ) : (
          <>
            <img
              src={logoSrc}
              alt=""
              width={250}
              height={40}
              className="ds-logo-fill-img ds-logo-fill-base"
              onError={() => setImgFailed(true)}
            />
            <img
              src={logoSrc}
              alt=""
              width={250}
              height={40}
              className="ds-logo-fill-img ds-logo-fill-ink"
              onError={() => setImgFailed(true)}
            />
          </>
        )}
      </div>
      <span className="ds-logo-fill-caption text-xs text-muted">{label}</span>
    </div>
  );
}

export function DailySplashOverlay({ logoSrc }: { logoSrc: string }) {
  const navigate = useNavigate();
  const { preferences, streakStats, updatePreferences } = useStorage();

  const todayKey = useMemo(() => formatLocalDateKey(new Date()), []);
  const yesterdayKey = useMemo(() => getYesterdayKey(new Date()), []);
  const todayLabel = useMemo(() => formatTodayTurkish(new Date()), []);

  const isJsdom =
    typeof navigator !== 'undefined' && /jsdom/i.test(navigator.userAgent);

  const shouldOpen =
    !isJsdom &&
    preferences.profile.onboarded &&
    preferences.lastDailySplashDate !== todayKey;

  const motionOff =
    preferences.animationMode === 'none' ||
    preferences.accessibility.reducedMotion;

  const [dismissed, setDismissed] = useState(false);
  const [phase, setPhase] = useState<'logo' | 'welcome'>(() =>
    motionOff ? 'welcome' : 'logo',
  );
  const [selectedGoalId, setSelectedGoalId] = useState<string>(
    DAILY_GOAL_OPTIONS[0].id,
  );
  const [dueErrorsCount, setDueErrorsCount] = useState<number>(0);

  const isVisible = shouldOpen && !dismissed;

  useEffect(() => {
    if (!isVisible) return;
    let cancelled = false;
    void getDueErrorBoxEntries()
      .then((list) => {
        if (!cancelled) setDueErrorsCount(list.length);
      })
      .catch(() => {
        // Ignore
      });
    return () => {
      cancelled = true;
    };
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible || phase !== 'logo') return;
    const timer = window.setTimeout(() => {
      setPhase('welcome');
    }, 850);
    return () => window.clearTimeout(timer);
  }, [isVisible, phase]);

  useEffect(() => {
    if (!isVisible) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        markSeenAndClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isVisible, todayKey]);

  const markSeenAndClose = (goal?: DailyGoalSelection, redirectTo?: string) => {
    setDismissed(true);
    updatePreferences({
      lastDailySplashDate: todayKey,
      ...(goal ? { dailyGoal: goal } : {}),
    });
    if (redirectTo) {
      navigate(redirectTo);
    }
  };

  if (!isVisible) {
    return null;
  }

  const displayName =
    preferences.profile.mode === 'named' && preferences.profile.firstName
      ? preferences.profile.firstName
      : null;

  const yesterdayCount = preferences.dailyActivity[yesterdayKey] ?? 0;
  const activeGoalOption =
    DAILY_GOAL_OPTIONS.find((g) => g.id === selectedGoalId) ??
    DAILY_GOAL_OPTIONS[0];

  const handleStartWithGoal = () => {
    const goal: DailyGoalSelection = {
      date: todayKey,
      id: activeGoalOption.id,
      label: activeGoalOption.label,
      targetCount: activeGoalOption.targetCount,
      route: activeGoalOption.route,
    };
    markSeenAndClose(goal, activeGoalOption.route);
  };

  const renderGoalIcon = (kind: GoalOption['icon']) => {
    switch (kind) {
      case 'exam':
        return <IconClipboardCheck size={16} />;
      case 'errorbox':
        return <IconArchive size={16} />;
      case 'pomodoro':
        return <IconClock size={16} />;
      default:
        return <IconFileText size={16} />;
    }
  };

  return (
    <div
      className="ds-splash-overlay no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="daily-splash-title"
    >
      {phase === 'logo' ? (
        <div className="ds-splash-center">
          <LogoFillLoader logoSrc={logoSrc} label="Günlük özetin hazırlanıyor..." />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setPhase('welcome')}
          >
            Geç
          </Button>
        </div>
      ) : (
        <div className="ds-splash-card ds-panel-enter stack">
          <div className="cluster-between">
            <Badge tone="neutral">{todayLabel}</Badge>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              iconOnly
              aria-label="Karşılama ekranını kapat"
              onClick={() => markSeenAndClose()}
            >
              <IconX size={16} />
            </Button>
          </div>

          <div className="stack-xs">
            <h2 id="daily-splash-title" style={{ fontSize: 'var(--text-2xl)' }}>
              <span className="ds-brand-light">Hoş geldin</span>
              {displayName ? (
                <>
                  <span className="ds-brand-light">, </span>
                  <span className="ds-brand-emphasis">{displayName}</span>
                </>
              ) : null}
            </h2>
            <p className="text-sm text-muted">
              {yesterdayCount > 0
                ? `Dün ${yesterdayCount} çalışma etkinliği tamamladın. Bugün hangi hedefle başlamak istersin?`
                : 'Bugün yeni bir çalışma günü. Kısa bir hedef seçip hemen başlayabilir ya da doğrudan kampüse geçebilirsin.'}
            </p>
          </div>

          {/* Yesterday & Status Summary */}
          <div className="ds-stat-strip">
            <div className="ds-stat-item">
              <span className="ds-stat-label">Dün Yaptıkların</span>
              <span className="ds-stat-value tabular-nums">
                {yesterdayCount}
              </span>
              <span className="ds-stat-delta">
                {yesterdayCount > 0 ? 'tamamlanan etkinlik' : 'yeni başlangıç'}
              </span>
            </div>
            <div className="ds-stat-item">
              <span className="ds-stat-label">Çalışma Serisi</span>
              <span className="ds-stat-value tabular-nums cluster-sm">
                <IconFlame size={16} />
                <span>{streakStats.currentStreak} gün</span>
              </span>
              <span className="ds-stat-delta">
                En uzun: {streakStats.longestStreak} gün
              </span>
            </div>
            <div className="ds-stat-item">
              <span className="ds-stat-label">Hata Kutusu</span>
              <span className="ds-stat-value tabular-nums">
                {dueErrorsCount}
              </span>
              <span className="ds-stat-delta">
                {dueErrorsCount > 0 ? 'tekrarı gelen soru' : 'bekleyen yok'}
              </span>
            </div>
          </div>

          {/* Daily Goal Picker */}
          <div className="stack-xs">
            <span className="ds-label">Bugünkü Hedefin (İsteğe Bağlı)</span>
            <div
              className="grid-2"
              style={{ gap: 'var(--space-2)' }}
              role="radiogroup"
              aria-label="Günlük çalışma hedefi seçimi"
            >
              {DAILY_GOAL_OPTIONS.map((opt) => {
                const isSelected = opt.id === selectedGoalId;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    className={
                      isSelected
                        ? 'ds-goal-option is-selected'
                        : 'ds-goal-option'
                    }
                    onClick={() => setSelectedGoalId(opt.id)}
                  >
                    <span className="cluster-between" style={{ width: '100%' }}>
                      <span className="cluster-sm">
                        {renderGoalIcon(opt.icon)}
                        <strong className="text-sm">{opt.label}</strong>
                      </span>
                      {isSelected ? <IconCheck size={15} /> : null}
                    </span>
                    <span className="text-xs text-muted">{opt.desc}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className="cluster-between"
            style={{
              paddingBlockStart: 'var(--space-3)',
              borderBlockStart: '1px solid var(--border)',
            }}
          >
            <Button
              type="button"
              variant="ghost"
              onClick={() => markSeenAndClose()}
            >
              Şimdilik Atla
            </Button>
            <Button
              type="button"
              variant="primary"
              rightIcon={<IconArrowRight size={16} />}
              onClick={handleStartWithGoal}
            >
              Hedefle Başla
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
