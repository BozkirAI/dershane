import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Badge,
  Button,
  EmptyState,
  IconArrowRight,
  IconCheck,
  IconClock,
  IconPause,
  IconPlay,
  IconRotateCw,
  IconVolume,
  IconVolumeOff,
  IconZap,
} from '../components/ui';
import {
  ALARM_TRACKS,
  AMBIENT_TRACKS,
  AUDIO_CATALOG,
} from '../data/audioCatalog';
import { usePomodoro, useStorage } from '../hooks';
import { usePageSeo } from '../seo';
import { formatLocalDateKey } from '../storage';
import type { PomodoroPhase } from '../types';

type ActivePhase = Exclude<PomodoroPhase, 'idle'>;

const PHASE_LABELS: Record<PomodoroPhase, string> = {
  idle: 'Hazır',
  work: 'Odak Oturumu',
  short_break: 'Kısa Mola',
  long_break: 'Uzun Mola',
};

function formatTimer(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function formatSessionDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString('tr-TR', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function PomodoroPage() {
  const meta = usePageSeo('/pomodoro');
  const { preferences, recordDailyActivity } = useStorage();
  const {
    snapshot,
    sessions,
    stats,
    muted,
    startWork,
    startPhase,
    pause,
    resume,
    reset,
    skipPhase,
    updateConfig,
    setContext,
    setAmbientTrack,
    setMuted,
    playSfx,
  } = usePomodoro({ audioTracks: AUDIO_CATALOG, persistSessions: true });

  const [focusGoal, setFocusGoal] = useState('');
  const [focusMode, setFocusMode] = useState(false);
  const [selectedPhaseTab, setSelectedPhaseTab] = useState<ActivePhase>('work');
  const [previewAmbientId, setPreviewAmbientId] = useState<string | null>(null);

  const previewAudioRef = useRef<HTMLAudioElement | null>(null);
  const prevCompletedWorkRef = useRef<number>(snapshot.completedWorkCycles);

  const isRunning = snapshot.status === 'running';
  const isBreakPhase =
    snapshot.phase === 'short_break' || snapshot.phase === 'long_break';

  useEffect(() => {
    if (snapshot.phase !== 'idle') {
      setSelectedPhaseTab(snapshot.phase);
    }
  }, [snapshot.phase]);

  useEffect(() => {
    const trimmed = focusGoal.trim();
    setContext({
      grade: preferences.selectedGrade,
      label: trimmed || undefined,
    });
  }, [focusGoal, preferences.selectedGrade, setContext]);

  useEffect(() => {
    if (snapshot.completedWorkCycles > prevCompletedWorkRef.current) {
      recordDailyActivity(1);
    }
    prevCompletedWorkRef.current = snapshot.completedWorkCycles;
  }, [snapshot.completedWorkCycles, recordDailyActivity]);

  // Sync remaining time to document.title while running & broadcast tick to Layout topbar
  useEffect(() => {
    if (typeof window !== 'undefined' && typeof CustomEvent === 'function') {
      window.dispatchEvent(
        new CustomEvent('dershane:pomodoro-tick', {
          detail: {
            phase: snapshot.phase,
            remainingSeconds: snapshot.remainingSeconds,
            running: snapshot.status === 'running',
          },
        }),
      );
    }

    if (typeof document !== 'undefined') {
      if (snapshot.status === 'running' && snapshot.phase !== 'idle') {
        const shortPhase = snapshot.phase === 'work' ? 'Odak' : 'Mola';
        document.title = `${formatTimer(snapshot.remainingSeconds)} · ${shortPhase} | BozkırEdu Dershane`;
      } else {
        document.title = meta.title;
      }
    }
  }, [snapshot.phase, snapshot.remainingSeconds, snapshot.status, meta.title]);

  const stopPreviewAudio = () => {
    if (previewAudioRef.current) {
      try {
        previewAudioRef.current.pause();
        previewAudioRef.current.currentTime = 0;
      } catch {
        // Ignore audio stop errors
      }
      previewAudioRef.current = null;
    }
    setPreviewAmbientId(null);
  };

  useEffect(() => {
    if (snapshot.status === 'running' && snapshot.phase === 'work') {
      stopPreviewAudio();
    }
  }, [snapshot.status, snapshot.phase]);

  useEffect(() => {
    if (previewAudioRef.current) {
      previewAudioRef.current.volume = snapshot.config.ambientVolume;
      previewAudioRef.current.muted = muted;
    }
  }, [snapshot.config.ambientVolume, muted]);

  useEffect(() => {
    return () => {
      if (previewAudioRef.current) {
        try {
          previewAudioRef.current.pause();
          previewAudioRef.current.currentTime = 0;
        } catch {
          // ignore
        }
        previewAudioRef.current = null;
      }
      if (typeof document !== 'undefined') {
        document.title = meta.title;
      }
      if (typeof window !== 'undefined' && typeof CustomEvent === 'function') {
        window.dispatchEvent(
          new CustomEvent('dershane:pomodoro-tick', {
            detail: { phase: 'idle', remainingSeconds: 0, running: false },
          }),
        );
      }
    };
  }, [meta.title]);

  const handleToggleAmbientTrack = (trackId: string) => {
    const isCurrentlySelected = snapshot.config.ambientTrackId === trackId;

    if (isCurrentlySelected) {
      setAmbientTrack(null);
      stopPreviewAudio();
      return;
    }

    setAmbientTrack(trackId);

    if (!(snapshot.status === 'running' && snapshot.phase === 'work')) {
      stopPreviewAudio();
      const track = AMBIENT_TRACKS.find((t) => t.id === trackId);
      if (track && typeof Audio !== 'undefined') {
        try {
          const audio = new Audio(track.src);
          audio.loop = true;
          audio.volume = snapshot.config.ambientVolume;
          audio.muted = muted;
          previewAudioRef.current = audio;
          setPreviewAmbientId(trackId);
          const maybePromise = audio.play();
          if (maybePromise && typeof maybePromise.catch === 'function') {
            maybePromise.catch(() => {
              // Ignore autoplay block
            });
          }
        } catch {
          setPreviewAmbientId(null);
        }
      }
    }
  };

  const handleSelectPhaseTab = (phase: ActivePhase) => {
    setSelectedPhaseTab(phase);
    if (snapshot.phase !== phase || snapshot.status === 'idle') {
      startPhase(phase);
    }
  };

  const handlePrimaryAction = () => {
    if (snapshot.status === 'running') {
      pause();
    } else if (snapshot.status === 'paused') {
      resume();
    } else if (selectedPhaseTab === 'work') {
      startWork();
    } else {
      startPhase(selectedPhaseTab);
    }
  };

  const todayKey = useMemo(() => formatLocalDateKey(new Date()), []);
  const todayStats = useMemo(() => {
    let todayFocusSeconds = 0;
    let todayWorkCount = 0;
    for (const s of sessions) {
      if (s.phase === 'work' && s.completedAt.slice(0, 10) === todayKey) {
        todayFocusSeconds += s.actualSeconds;
        if (s.completed) todayWorkCount += 1;
      }
    }
    return {
      minutes: Math.round((todayFocusSeconds / 60) * 10) / 10,
      count: todayWorkCount,
    };
  }, [sessions, todayKey]);

  const recentSessions = useMemo(
    () =>
      [...sessions]
        .sort((a, b) => b.completedAt.localeCompare(a.completedAt))
        .slice(0, 12),
    [sessions],
  );

  // SVG progress ring geometry
  const radius = 92;
  const circumference = 2 * Math.PI * radius;
  const progressRatio =
    snapshot.plannedSeconds > 0
      ? Math.min(
          1,
          Math.max(
            0,
            (snapshot.plannedSeconds - snapshot.remainingSeconds) /
              snapshot.plannedSeconds,
          ),
        )
      : 0;
  const strokeOffset = circumference * (1 - progressRatio);

  const activeAmbientPlaying =
    snapshot.config.ambientTrackId !== null &&
    !muted &&
    ((snapshot.status === 'running' && snapshot.phase === 'work') ||
      previewAmbientId === snapshot.config.ambientTrackId);

  return (
    <article className="stack-lg">
      <header className="cluster-between">
        <div className="stack-xs">
          <h1>{meta.h1}</h1>
          <p className="text-muted prose">
            Odak oturumunuzu başlatın, yerel .wav ortam sesleriyle çalışma
            masanızın ritmini kurun ve günlük sürenizi cihazınızda izleyin.
          </p>
        </div>

        <div className="cluster-sm">
          <Button
            variant={muted ? 'danger' : 'outline'}
            size="sm"
            aria-pressed={muted}
            leftIcon={
              muted ? <IconVolumeOff size={15} /> : <IconVolume size={15} />
            }
            onClick={() => setMuted(!muted)}
          >
            {muted ? 'Ses Kapalı' : 'Ses Açık'}
          </Button>
          <Button
            variant={focusMode ? 'primary' : 'soft'}
            size="sm"
            aria-pressed={focusMode}
            leftIcon={<IconZap size={15} />}
            onClick={() => setFocusMode((prev) => !prev)}
          >
            {focusMode ? 'Normal Görünüme Dön' : 'Dikkat Dağıtmayan Mod'}
          </Button>
        </div>
      </header>

      {!focusMode ? (
        <section aria-label="Günlük odak özeti" className="ds-stat-strip">
          <div className="ds-stat-item">
            <span className="ds-stat-label">Bugünkü Odak</span>
            <span className="ds-stat-value tabular-nums">
              {todayStats.minutes} dk
            </span>
            <span className="ds-stat-delta tabular-nums">
              {todayStats.count} tamamlanan oturum
            </span>
          </div>
          <div className="ds-stat-item">
            <span className="ds-stat-label">Toplam Odak Süresi</span>
            <span className="ds-stat-value tabular-nums">
              {stats.totalFocusMinutes} dk
            </span>
            <span className="ds-stat-delta tabular-nums">
              {stats.completedWorkSessions} / {stats.totalWorkSessions} oturum
            </span>
          </div>
          <div className="ds-stat-item">
            <span className="ds-stat-label">Döngü İlerlemesi</span>
            <span className="ds-stat-value tabular-nums">
              {snapshot.completedWorkCycles} / {snapshot.cyclesBeforeLongBreak}
            </span>
            <span className="ds-stat-delta">Uzun mola hedefi</span>
          </div>
          <div className="ds-stat-item">
            <span className="ds-stat-label">Ortam Sesi</span>
            <span
              className="ds-stat-value"
              style={{ fontSize: 'var(--text-base)' }}
            >
              {snapshot.config.ambientTrackId
                ? AMBIENT_TRACKS.find(
                    (t) => t.id === snapshot.config.ambientTrackId,
                  )?.name ?? 'Seçili'
                : 'Kapalı'}
            </span>
            <span className="ds-stat-delta">
              {activeAmbientPlaying ? 'Çalıyor' : 'Beklemede'}
            </span>
          </div>
        </section>
      ) : null}

      <div className={focusMode ? 'stack' : 'split-layout'}>
        {/* Main Centered Focus Studio Panel */}
        <section
          aria-label="Pomodoro zamanlayıcı stüdyosu"
          className="ds-panel ds-panel-enter stack-lg"
        >
          <div className="cluster-between">
            <div
              className="ds-segmented"
              role="group"
              aria-label="Pomodoro aşaması seçimi"
            >
              {(
                [
                  { id: 'work', label: 'Odak' },
                  { id: 'short_break', label: 'Kısa Mola' },
                  { id: 'long_break', label: 'Uzun Mola' },
                ] as const
              ).map((phaseItem) => (
                <button
                  key={phaseItem.id}
                  type="button"
                  className="ds-segmented-btn"
                  aria-pressed={selectedPhaseTab === phaseItem.id}
                  onClick={() => handleSelectPhaseTab(phaseItem.id)}
                >
                  {phaseItem.label}
                </button>
              ))}
            </div>

            <Badge
              tone={
                isRunning ? (isBreakPhase ? 'success' : 'accent') : 'neutral'
              }
              dot={isRunning}
              icon={<IconClock size={13} />}
            >
              {isRunning
                ? 'Çalışıyor'
                : snapshot.status === 'paused'
                  ? 'Duraklatıldı'
                  : 'Hazır'}
            </Badge>
          </div>

          <div
            className="stack-lg"
            style={{
              alignItems: 'center',
              textAlign: 'center',
              paddingBlock: 'var(--space-2)',
            }}
          >
            {/* Large Crisp SVG Progress Ring */}
            <div
              className={[
                'ds-pomodoro-ring',
                isBreakPhase ? 'ds-pomodoro-ring--break' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              role="timer"
              aria-live="off"
              aria-label={`${PHASE_LABELS[snapshot.phase]}, kalan süre ${formatTimer(snapshot.remainingSeconds)}`}
            >
              <svg
                className="ds-pomodoro-svg"
                viewBox="0 0 220 220"
                aria-hidden="true"
              >
                <circle
                  className="ds-pomodoro-track"
                  cx="110"
                  cy="110"
                  r={radius}
                />
                <circle
                  className="ds-pomodoro-arc"
                  cx="110"
                  cy="110"
                  r={radius}
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeOffset}
                />
              </svg>
              <div className="ds-pomodoro-center">
                <span className="ds-pomodoro-time tabular-nums">
                  {formatTimer(snapshot.remainingSeconds)}
                </span>
                <span className="ds-pomodoro-phase">
                  {PHASE_LABELS[snapshot.phase]}
                </span>
              </div>
            </div>

            {/* Focus Goal Input */}
            <div
              className="ds-field"
              style={{ width: '100%', maxWidth: '28rem', textAlign: 'start' }}
            >
              <label htmlFor="pomodoro-goal-input" className="ds-label">
                Bu oturumun odak hedefi
              </label>
              <input
                id="pomodoro-goal-input"
                type="text"
                className="ds-input"
                placeholder="Örn: 11. Sınıf Trigonometri 20 soru çözümü"
                value={focusGoal}
                onChange={(e) => setFocusGoal(e.target.value)}
              />
            </div>

            {/* Timer Controls */}
            <div className="cluster" style={{ justifyContent: 'center' }}>
              <Button
                variant="primary"
                size="lg"
                leftIcon={
                  isRunning ? <IconPause size={17} /> : <IconPlay size={17} />
                }
                onClick={handlePrimaryAction}
              >
                {isRunning
                  ? 'Duraklat'
                  : snapshot.status === 'paused'
                    ? 'Devam Et'
                    : 'Başlat'}
              </Button>
              <Button
                variant="outline"
                size="lg"
                leftIcon={<IconRotateCw size={16} />}
                onClick={() => {
                  reset();
                  stopPreviewAudio();
                }}
              >
                Sıfırla
              </Button>
              <Button
                variant="ghost"
                size="lg"
                rightIcon={<IconArrowRight size={16} />}
                onClick={skipPhase}
              >
                Aşamayı Atla
              </Button>
            </div>
          </div>
        </section>

        {/* Right Side: Real WAV Audio Mixer & Duration Settings */}
        {!focusMode ? (
          <div className="stack">
            <section
              aria-label="Gerçek ses mikseri"
              className="ds-panel stack"
            >
              <div className="cluster-between">
                <div className="stack-xs">
                  <div className="cluster-sm">
                    <IconVolume size={17} />
                    <h2 className="ds-card-title">Gerçek Ses Mikseri</h2>
                  </div>
                  <p className="ds-card-subtitle">
                    Çevrimdışı yerel .wav ortam sesleri ve bildirim çanları.
                  </p>
                </div>
                {previewAmbientId ? (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      stopPreviewAudio();
                      setAmbientTrack(null);
                    }}
                  >
                    Durdur
                  </Button>
                ) : null}
              </div>

              {/* Tactile Ambient Track Ledger */}
              <div className="stack-xs">
                <span className="ds-label">Döngülü Ortam Sesleri</span>
                <div className="ds-ledger">
                  {AMBIENT_TRACKS.map((track) => {
                    const isActive =
                      snapshot.config.ambientTrackId === track.id;
                    return (
                      <button
                        key={track.id}
                        type="button"
                        aria-pressed={isActive}
                        className="ds-ledger-row-btn"
                        style={{
                          backgroundColor: isActive
                            ? 'var(--accent-soft)'
                            : undefined,
                        }}
                        onClick={() => handleToggleAmbientTrack(track.id)}
                      >
                        <div className="cluster-sm min-w-0">
                          {isActive ? (
                            <IconVolume
                              size={16}
                              style={{ color: 'var(--accent)' }}
                            />
                          ) : (
                            <IconVolumeOff
                              size={16}
                              style={{ color: 'var(--text-muted)' }}
                            />
                          )}
                          <div className="stack-xs min-w-0">
                            <strong
                              style={{
                                fontSize: 'var(--text-sm)',
                                color: isActive
                                  ? 'var(--accent)'
                                  : 'var(--text)',
                              }}
                            >
                              {track.name}
                            </strong>
                            <span className="text-xs text-muted">
                              {track.description}
                            </span>
                          </div>
                        </div>
                        <Badge tone={isActive ? 'accent' : 'neutral'} dot={isActive}>
                          {isActive ? 'Açık' : 'Kapalı'}
                        </Badge>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="ds-field">
                <div className="cluster-between">
                  <label htmlFor="ambient-vol-slider" className="ds-label">
                    Ortam Sesi Düzeyi
                  </label>
                  <span className="ds-course-code tabular-nums">
                    %{Math.round(snapshot.config.ambientVolume * 100)}
                  </span>
                </div>
                <input
                  id="ambient-vol-slider"
                  type="range"
                  className="ds-slider"
                  min={0}
                  max={100}
                  step={5}
                  value={Math.round(snapshot.config.ambientVolume * 100)}
                  onChange={(e) =>
                    updateConfig({
                      ambientVolume: Number(e.target.value) / 100,
                    })
                  }
                />
              </div>

              <div className="stack-xs">
                <span className="ds-label">Bildirim ve Alarm Çanları</span>
                <div className="ds-field">
                  <label htmlFor="alarm-track-select" className="ds-hint">
                    Oturum bitiş zili
                  </label>
                  <select
                    id="alarm-track-select"
                    className="ds-select"
                    value={snapshot.config.alarmTrackId}
                    onChange={(e) =>
                      updateConfig({ alarmTrackId: e.target.value })
                    }
                  >
                    {ALARM_TRACKS.map((track) => (
                      <option key={track.id} value={track.id}>
                        {track.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="cluster-sm">
                  {ALARM_TRACKS.map((track) => (
                    <Button
                      key={track.id}
                      size="sm"
                      variant="soft"
                      leftIcon={<IconPlay size={13} />}
                      onClick={() =>
                        playSfx(track.id, snapshot.config.alarmVolume)
                      }
                    >
                      Önizle: {track.name.split(' ')[0]}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="ds-field">
                <div className="cluster-between">
                  <label htmlFor="alarm-vol-slider" className="ds-label">
                    Alarm Sesi Düzeyi
                  </label>
                  <span className="ds-course-code tabular-nums">
                    %{Math.round(snapshot.config.alarmVolume * 100)}
                  </span>
                </div>
                <input
                  id="alarm-vol-slider"
                  type="range"
                  className="ds-slider"
                  min={0}
                  max={100}
                  step={5}
                  value={Math.round(snapshot.config.alarmVolume * 100)}
                  onChange={(e) =>
                    updateConfig({
                      alarmVolume: Number(e.target.value) / 100,
                    })
                  }
                />
              </div>
            </section>

            {/* Duration Settings */}
            <section
              aria-label="Süre ayarları"
              className="ds-panel stack-sm"
            >
              <div className="stack-xs">
                <h2 className="ds-card-title">Süre Ayarları</h2>
                <p className="ds-card-subtitle">
                  Değişiklikler tarayıcı tercihlerinize anında kaydedilir.
                </p>
              </div>

              <div className="grid-2">
                <div className="ds-field">
                  <label htmlFor="pom-work-min" className="ds-label">
                    Odak (dk)
                  </label>
                  <input
                    id="pom-work-min"
                    type="number"
                    className="ds-input tabular-nums"
                    min={5}
                    max={120}
                    value={snapshot.config.workMinutes}
                    onChange={(e) =>
                      updateConfig({
                        workMinutes: Math.max(
                          1,
                          Math.min(180, Number(e.target.value) || 25),
                        ),
                      })
                    }
                  />
                </div>
                <div className="ds-field">
                  <label htmlFor="pom-short-min" className="ds-label">
                    Kısa Mola (dk)
                  </label>
                  <input
                    id="pom-short-min"
                    type="number"
                    className="ds-input tabular-nums"
                    min={1}
                    max={30}
                    value={snapshot.config.shortBreakMinutes}
                    onChange={(e) =>
                      updateConfig({
                        shortBreakMinutes: Math.max(
                          1,
                          Math.min(60, Number(e.target.value) || 5),
                        ),
                      })
                    }
                  />
                </div>
                <div className="ds-field">
                  <label htmlFor="pom-long-min" className="ds-label">
                    Uzun Mola (dk)
                  </label>
                  <input
                    id="pom-long-min"
                    type="number"
                    className="ds-input tabular-nums"
                    min={5}
                    max={60}
                    value={snapshot.config.longBreakMinutes}
                    onChange={(e) =>
                      updateConfig({
                        longBreakMinutes: Math.max(
                          1,
                          Math.min(90, Number(e.target.value) || 15),
                        ),
                      })
                    }
                  />
                </div>
                <div className="ds-field">
                  <label htmlFor="pom-cycles" className="ds-label">
                    Uzun Mola Aralığı
                  </label>
                  <input
                    id="pom-cycles"
                    type="number"
                    className="ds-input tabular-nums"
                    min={2}
                    max={8}
                    value={snapshot.config.cyclesBeforeLongBreak}
                    onChange={(e) =>
                      updateConfig({
                        cyclesBeforeLongBreak: Math.max(
                          1,
                          Math.min(12, Number(e.target.value) || 4),
                        ),
                      })
                    }
                  />
                </div>
              </div>

              <label className="cluster-sm" style={{ cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={snapshot.config.autoStartBreaks}
                  onChange={(e) =>
                    updateConfig({ autoStartBreaks: e.target.checked })
                  }
                />
                <span className="text-sm">Molaları otomatik başlat</span>
              </label>

              <label className="cluster-sm" style={{ cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={snapshot.config.autoStartWork}
                  onChange={(e) =>
                    updateConfig({ autoStartWork: e.target.checked })
                  }
                />
                <span className="text-sm">
                  Mola sonrası odak oturumunu otomatik başlat
                </span>
              </label>
            </section>
          </div>
        ) : null}
      </div>

      {/* Completed Pomodoro Session Ledger */}
      {!focusMode ? (
        <section
          aria-labelledby="pomodoro-gecmis-baslik"
          className="ds-panel stack-sm"
        >
          <div className="cluster-between">
            <h2
              id="pomodoro-gecmis-baslik"
              style={{ fontSize: 'var(--text-lg)' }}
            >
              Son Pomodoro Oturumları
            </h2>
            <span className="ds-course-code tabular-nums">
              {sessions.length} kayıt
            </span>
          </div>

          {recentSessions.length === 0 ? (
            <EmptyState
              compact
              icon={<IconClock size={22} />}
              title="Henüz kaydedilmiş Pomodoro oturumu yok"
              description="İlk odak oturumunuzu tamamladığınızda süre ve hedef bilgileri yerel IndexedDB günlüğüne otomatik işlenir."
            />
          ) : (
            <div className="ds-ledger">
              {recentSessions.map((session) => (
                <div
                  key={session.id}
                  className="ds-ledger-row"
                  style={{ flexWrap: 'wrap' }}
                >
                  <div className="cluster-sm min-w-0">
                    <Badge
                      tone={session.phase === 'work' ? 'accent' : 'success'}
                    >
                      {PHASE_LABELS[session.phase]}
                    </Badge>
                    <strong>{session.label || 'Genel çalışma'}</strong>
                  </div>
                  <div className="cluster-sm tabular-nums">
                    <span className="ds-course-code">
                      {Math.max(1, Math.round(session.actualSeconds / 60))} dk
                    </span>
                    <span className="text-xs text-muted">
                      {formatSessionDate(session.completedAt)}
                    </span>
                    <Badge
                      tone={session.completed ? 'success' : 'neutral'}
                      icon={session.completed ? <IconCheck size={12} /> : undefined}
                    >
                      {session.completed ? 'Tamamlandı' : 'Atlandı'}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      ) : null}
    </article>
  );
}

export default PomodoroPage;
