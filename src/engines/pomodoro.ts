import type {
  AudioTrack,
  Grade,
  PomodoroConfig,
  PomodoroPhase,
  PomodoroSession,
  SubjectId,
} from '../types';
import { getAllItems, putItem } from '../storage/indexedDb';
import { DEFAULT_POMODORO_CONFIG } from '../storage/localStorage';

export type PomodoroRunStatus = 'idle' | 'running' | 'paused';

export interface PomodoroContextMeta {
  grade?: Grade;
  subjectId?: SubjectId;
  topicId?: string;
  label?: string;
}

export interface PomodoroSnapshot {
  phase: PomodoroPhase;
  status: PomodoroRunStatus;
  remainingSeconds: number;
  plannedSeconds: number;
  elapsedSeconds: number;
  completedWorkCycles: number;
  cyclesBeforeLongBreak: number;
  config: PomodoroConfig;
  context?: PomodoroContextMeta;
}

export interface PomodoroTransitionEvent {
  completedPhase: Exclude<PomodoroPhase, 'idle'>;
  nextPhase: Exclude<PomodoroPhase, 'idle'>;
  session: PomodoroSession;
}

export type PomodoroListener = (snapshot: PomodoroSnapshot) => void;
export type PomodoroCompleteHandler = (event: PomodoroTransitionEvent) => void;

const DEFAULT_AUDIO_SRC_MAP: Record<string, string> = {
  'bell-start': '/audio/bell-start.wav',
  'bell-end': '/audio/bell-end.wav',
  'break-chime': '/audio/break-chime.wav',
  'rain-loop': '/audio/rain-loop.wav',
  'brown-noise-loop': '/audio/brown-noise-loop.wav',
  'fireplace-loop': '/audio/fireplace-loop.wav',
  'clock-tick-loop': '/audio/clock-tick-loop.wav',
  'correct-ding': '/audio/correct-ding.wav',
  'wrong-thud': '/audio/wrong-thud.wav',
};

function clampVolume(vol: number): number {
  if (!Number.isFinite(vol)) return 0.5;
  return Math.min(1, Math.max(0, vol));
}

/**
 * Browser-safe audio mixer supporting simultaneous one-shot chimes (alarms/SFX)
 * and loopable ambient study tracks from `/audio/*.wav`.
 */
export class PomodoroAudioMixer {
  private readonly trackMap = new Map<string, string>(
    Object.entries(DEFAULT_AUDIO_SRC_MAP)
  );
  private ambientAudio: HTMLAudioElement | null = null;
  private activeAmbientId: string | null = null;
  private ambientVolume = 0.35;
  private alarmVolume = 0.75;
  private muted = false;

  registerTracks(tracks: AudioTrack[]): void {
    for (const track of tracks) {
      this.trackMap.set(track.id, track.src);
    }
  }

  resolveTrackSrc(trackId: string): string {
    return this.trackMap.get(trackId) ?? `/audio/${trackId}.wav`;
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.ambientAudio) {
      this.ambientAudio.muted = muted;
    }
  }

  isMuted(): boolean {
    return this.muted;
  }

  setAlarmVolume(volume: number): void {
    this.alarmVolume = clampVolume(volume);
  }

  setAmbientVolume(volume: number): void {
    this.ambientVolume = clampVolume(volume);
    if (this.ambientAudio) {
      this.ambientAudio.volume = this.ambientVolume;
    }
  }

  getActiveAmbientId(): string | null {
    return this.activeAmbientId;
  }

  playChime(trackId: string, volume?: number): boolean {
    if (this.muted || typeof Audio === 'undefined') {
      return false;
    }
    try {
      const audio = new Audio(this.resolveTrackSrc(trackId));
      audio.loop = false;
      audio.volume = clampVolume(volume ?? this.alarmVolume);
      const maybePromise = audio.play();
      if (maybePromise && typeof maybePromise.catch === 'function') {
        maybePromise.catch(() => {
          // Ignore autoplay restriction errors in headless/browser environments
        });
      }
      return true;
    } catch {
      return false;
    }
  }

  startAmbient(trackId: string | null, volume?: number): boolean {
    if (!trackId) {
      this.stopAmbient();
      return false;
    }
    if (volume !== undefined) {
      this.ambientVolume = clampVolume(volume);
    }
    if (this.activeAmbientId === trackId && this.ambientAudio) {
      this.ambientAudio.volume = this.ambientVolume;
      this.ambientAudio.muted = this.muted;
      return true;
    }

    this.stopAmbient();
    this.activeAmbientId = trackId;

    if (typeof Audio === 'undefined') {
      return false;
    }
    try {
      const audio = new Audio(this.resolveTrackSrc(trackId));
      audio.loop = true;
      audio.volume = this.ambientVolume;
      audio.muted = this.muted;
      this.ambientAudio = audio;
      const maybePromise = audio.play();
      if (maybePromise && typeof maybePromise.catch === 'function') {
        maybePromise.catch(() => {
          // Ignore autoplay restriction errors
        });
      }
      return true;
    } catch {
      return false;
    }
  }

  stopAmbient(): void {
    if (this.ambientAudio) {
      try {
        this.ambientAudio.pause();
        this.ambientAudio.currentTime = 0;
      } catch {
        // ignore
      }
    }
    this.ambientAudio = null;
    this.activeAmbientId = null;
  }
}

export async function logPomodoroSession(
  session: PomodoroSession
): Promise<PomodoroSession> {
  return putItem('pomodoroSessions', session);
}

export async function getAllPomodoroSessions(): Promise<PomodoroSession[]> {
  return getAllItems('pomodoroSessions');
}

export interface PomodoroStats {
  totalWorkSessions: number;
  completedWorkSessions: number;
  totalFocusMinutes: number;
  totalBreakMinutes: number;
}

export function computePomodoroStats(sessions: PomodoroSession[]): PomodoroStats {
  let totalWorkSessions = 0;
  let completedWorkSessions = 0;
  let totalFocusSeconds = 0;
  let totalBreakSeconds = 0;

  for (const s of sessions) {
    if (s.phase === 'work') {
      totalWorkSessions += 1;
      if (s.completed) completedWorkSessions += 1;
      totalFocusSeconds += s.actualSeconds;
    } else {
      totalBreakSeconds += s.actualSeconds;
    }
  }

  return {
    totalWorkSessions,
    completedWorkSessions,
    totalFocusMinutes: Math.round((totalFocusSeconds / 60) * 10) / 10,
    totalBreakMinutes: Math.round((totalBreakSeconds / 60) * 10) / 10,
  };
}

/**
 * Headless Pomodoro state machine with optional IndexedDB logging & audio mixer integration.
 */
export class PomodoroEngine {
  private config: PomodoroConfig;
  private phase: PomodoroPhase = 'idle';
  private status: PomodoroRunStatus = 'idle';
  private plannedSeconds = 0;
  private remainingSeconds = 0;
  private elapsedSeconds = 0;
  private completedWorkCycles = 0;
  private sessionStartedAt: string | null = null;
  private context?: PomodoroContextMeta;
  private persistSessions: boolean;
  private readonly mixer?: PomodoroAudioMixer;
  private readonly listeners = new Set<PomodoroListener>();
  private readonly completeHandlers = new Set<PomodoroCompleteHandler>();
  private intervalHandle: ReturnType<typeof setInterval> | null = null;

  constructor(options?: {
    config?: Partial<PomodoroConfig>;
    mixer?: PomodoroAudioMixer;
    persistSessions?: boolean;
  }) {
    this.config = {
      ...DEFAULT_POMODORO_CONFIG,
      ...(options?.config ?? {}),
    };
    this.mixer = options?.mixer;
    this.persistSessions = options?.persistSessions ?? true;
    this.plannedSeconds = this.config.workMinutes * 60;
    this.remainingSeconds = this.plannedSeconds;
  }

  getSnapshot(): PomodoroSnapshot {
    return {
      phase: this.phase,
      status: this.status,
      remainingSeconds: this.remainingSeconds,
      plannedSeconds: this.plannedSeconds,
      elapsedSeconds: this.elapsedSeconds,
      completedWorkCycles: this.completedWorkCycles,
      cyclesBeforeLongBreak: this.config.cyclesBeforeLongBreak,
      config: { ...this.config },
      context: this.context ? { ...this.context } : undefined,
    };
  }

  subscribe(listener: PomodoroListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  onPhaseComplete(handler: PomodoroCompleteHandler): () => void {
    this.completeHandlers.add(handler);
    return () => {
      this.completeHandlers.delete(handler);
    };
  }

  private emit(): void {
    const snap = this.getSnapshot();
    for (const listener of this.listeners) {
      listener(snap);
    }
  }

  private durationForPhase(phase: Exclude<PomodoroPhase, 'idle'>): number {
    if (phase === 'work') return Math.max(60, Math.round(this.config.workMinutes * 60));
    if (phase === 'short_break')
      return Math.max(60, Math.round(this.config.shortBreakMinutes * 60));
    return Math.max(60, Math.round(this.config.longBreakMinutes * 60));
  }

  updateConfig(patch: Partial<PomodoroConfig>): PomodoroSnapshot {
    this.config = { ...this.config, ...patch };
    if (this.mixer) {
      this.mixer.setAlarmVolume(this.config.alarmVolume);
      this.mixer.setAmbientVolume(this.config.ambientVolume);
    }
    if (this.status === 'idle') {
      this.plannedSeconds = this.durationForPhase('work');
      this.remainingSeconds = this.plannedSeconds;
    }
    this.emit();
    return this.getSnapshot();
  }

  setContext(context?: PomodoroContextMeta): void {
    this.context = context;
    this.emit();
  }

  startPhase(
    phase: Exclude<PomodoroPhase, 'idle'>,
    now: Date = new Date()
  ): PomodoroSnapshot {
    this.phase = phase;
    this.status = 'running';
    this.plannedSeconds = this.durationForPhase(phase);
    this.remainingSeconds = this.plannedSeconds;
    this.elapsedSeconds = 0;
    this.sessionStartedAt = now.toISOString();

    if (this.mixer) {
      if (phase === 'work') {
        this.mixer.playChime('bell-start', this.config.alarmVolume);
        if (this.config.ambientTrackId) {
          this.mixer.startAmbient(
            this.config.ambientTrackId,
            this.config.ambientVolume
          );
        }
      } else {
        this.mixer.stopAmbient();
        this.mixer.playChime(this.config.breakTrackId, this.config.alarmVolume);
      }
    }

    this.emit();
    return this.getSnapshot();
  }

  startWork(now: Date = new Date()): PomodoroSnapshot {
    return this.startPhase('work', now);
  }

  pause(): PomodoroSnapshot {
    if (this.status === 'running') {
      this.status = 'paused';
      this.mixer?.stopAmbient();
      this.emit();
    }
    return this.getSnapshot();
  }

  resume(): PomodoroSnapshot {
    if (this.status === 'paused' && this.phase !== 'idle') {
      this.status = 'running';
      if (this.phase === 'work' && this.config.ambientTrackId) {
        this.mixer?.startAmbient(
          this.config.ambientTrackId,
          this.config.ambientVolume
        );
      }
      this.emit();
    }
    return this.getSnapshot();
  }

  reset(): PomodoroSnapshot {
    this.stopInterval();
    this.phase = 'idle';
    this.status = 'idle';
    this.plannedSeconds = this.durationForPhase('work');
    this.remainingSeconds = this.plannedSeconds;
    this.elapsedSeconds = 0;
    this.sessionStartedAt = null;
    this.mixer?.stopAmbient();
    this.emit();
    return this.getSnapshot();
  }

  tick(deltaSeconds = 1, now: Date = new Date()): PomodoroTransitionEvent | null {
    if (this.status !== 'running' || this.phase === 'idle') {
      return null;
    }
    const step = Math.max(0, deltaSeconds);
    this.elapsedSeconds += step;
    this.remainingSeconds = Math.max(0, this.remainingSeconds - step);

    if (this.remainingSeconds <= 0) {
      return this.completeCurrentPhase(true, now);
    }

    this.emit();
    return null;
  }

  skipPhase(now: Date = new Date()): PomodoroTransitionEvent | null {
    if (this.phase === 'idle') {
      this.startWork(now);
      return null;
    }
    return this.completeCurrentPhase(false, now);
  }

  private completeCurrentPhase(
    completed: boolean,
    now: Date
  ): PomodoroTransitionEvent {
    const finishedPhase = this.phase as Exclude<PomodoroPhase, 'idle'>;
    const session: PomodoroSession = {
      id: `pom_${now.getTime()}_${Math.floor(Math.random() * 10000)}`,
      startedAt: this.sessionStartedAt ?? now.toISOString(),
      completedAt: now.toISOString(),
      phase: finishedPhase,
      plannedSeconds: this.plannedSeconds,
      actualSeconds: Math.min(this.plannedSeconds, Math.round(this.elapsedSeconds)),
      completed,
      grade: this.context?.grade,
      subjectId: this.context?.subjectId,
      topicId: this.context?.topicId,
      label: this.context?.label,
    };

    if (this.persistSessions) {
      logPomodoroSession(session).catch(() => {
        // Keep state machine resilient even if storage write fails
      });
    }

    let nextPhase: Exclude<PomodoroPhase, 'idle'>;
    if (finishedPhase === 'work') {
      if (completed) {
        this.completedWorkCycles += 1;
      }
      const isLongBreak =
        this.completedWorkCycles > 0 &&
        this.completedWorkCycles % this.config.cyclesBeforeLongBreak === 0;
      nextPhase = isLongBreak ? 'long_break' : 'short_break';
      this.mixer?.stopAmbient();
      this.mixer?.playChime(this.config.alarmTrackId, this.config.alarmVolume);
    } else {
      nextPhase = 'work';
      this.mixer?.playChime(this.config.breakTrackId, this.config.alarmVolume);
    }

    const shouldAutoStart =
      nextPhase === 'work'
        ? this.config.autoStartWork
        : this.config.autoStartBreaks;

    this.phase = nextPhase;
    this.plannedSeconds = this.durationForPhase(nextPhase);
    this.remainingSeconds = this.plannedSeconds;
    this.elapsedSeconds = 0;
    this.status = shouldAutoStart ? 'running' : 'paused';
    this.sessionStartedAt = shouldAutoStart ? now.toISOString() : null;

    if (shouldAutoStart && nextPhase === 'work' && this.config.ambientTrackId) {
      this.mixer?.startAmbient(
        this.config.ambientTrackId,
        this.config.ambientVolume
      );
    }

    const event: PomodoroTransitionEvent = {
      completedPhase: finishedPhase,
      nextPhase,
      session,
    };
    for (const handler of this.completeHandlers) {
      handler(event);
    }
    this.emit();
    return event;
  }

  startInterval(): void {
    if (this.intervalHandle !== null) return;
    this.intervalHandle = setInterval(() => {
      this.tick(1, new Date());
    }, 1000);
  }

  stopInterval(): void {
    if (this.intervalHandle !== null) {
      clearInterval(this.intervalHandle);
      this.intervalHandle = null;
    }
  }
}
