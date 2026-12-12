import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type {
  AudioTrack,
  PomodoroConfig,
  PomodoroPhase,
  PomodoroSession,
} from '../types';
import {
  getUserPreferences,
  updateUserPreferences,
} from '../storage/localStorage';
import {
  computePomodoroStats,
  getAllPomodoroSessions,
  PomodoroAudioMixer,
  PomodoroEngine,
  type PomodoroContextMeta,
  type PomodoroSnapshot,
  type PomodoroStats,
} from '../engines/pomodoro';

export interface UsePomodoroOptions {
  audioTracks?: AudioTrack[];
  persistSessions?: boolean;
}

export interface UsePomodoroReturn {
  snapshot: PomodoroSnapshot;
  sessions: PomodoroSession[];
  stats: PomodoroStats;
  muted: boolean;
  startWork: () => void;
  startPhase: (phase: Exclude<PomodoroPhase, 'idle'>) => void;
  pause: () => void;
  resume: () => void;
  reset: () => void;
  skipPhase: () => void;
  updateConfig: (patch: Partial<PomodoroConfig>) => void;
  setContext: (context?: PomodoroContextMeta) => void;
  setAmbientTrack: (trackId: string | null) => void;
  setMuted: (muted: boolean) => void;
  playSfx: (trackId: string, volume?: number) => boolean;
  refreshSessions: () => Promise<void>;
}

export function usePomodoro(options?: UsePomodoroOptions): UsePomodoroReturn {
  const initialPrefs = useMemo(() => getUserPreferences(), []);
  const mixerRef = useRef<PomodoroAudioMixer | null>(null);
  const engineRef = useRef<PomodoroEngine | null>(null);

  if (!mixerRef.current) {
    mixerRef.current = new PomodoroAudioMixer();
    mixerRef.current.setMuted(initialPrefs.audioMuted);
    mixerRef.current.setAlarmVolume(initialPrefs.pomodoro.alarmVolume);
    mixerRef.current.setAmbientVolume(initialPrefs.pomodoro.ambientVolume);
    if (options?.audioTracks) {
      mixerRef.current.registerTracks(options.audioTracks);
    }
  }

  if (!engineRef.current) {
    engineRef.current = new PomodoroEngine({
      config: initialPrefs.pomodoro,
      mixer: mixerRef.current,
      persistSessions: options?.persistSessions ?? true,
    });
  }

  const [snapshot, setSnapshot] = useState<PomodoroSnapshot>(() =>
    engineRef.current!.getSnapshot()
  );
  const [sessions, setSessions] = useState<PomodoroSession[]>([]);
  const [muted, setMutedState] = useState<boolean>(initialPrefs.audioMuted);

  const refreshSessions = useCallback(async () => {
    const loaded = await getAllPomodoroSessions();
    setSessions(loaded);
  }, []);

  useEffect(() => {
    if (options?.audioTracks && mixerRef.current) {
      mixerRef.current.registerTracks(options.audioTracks);
    }
  }, [options?.audioTracks]);

  useEffect(() => {
    const engine = engineRef.current!;
    const unsubSnap = engine.subscribe((next) => setSnapshot(next));
    const unsubComplete = engine.onPhaseComplete(() => {
      void refreshSessions();
    });
    engine.startInterval();
    void refreshSessions();

    return () => {
      unsubSnap();
      unsubComplete();
      engine.stopInterval();
      mixerRef.current?.stopAmbient();
    };
  }, [refreshSessions]);

  const stats = useMemo(() => computePomodoroStats(sessions), [sessions]);

  const startWork = useCallback(() => {
    engineRef.current?.startWork();
  }, []);

  const startPhase = useCallback((phase: Exclude<PomodoroPhase, 'idle'>) => {
    engineRef.current?.startPhase(phase);
  }, []);

  const pause = useCallback(() => {
    engineRef.current?.pause();
  }, []);

  const resume = useCallback(() => {
    engineRef.current?.resume();
  }, []);

  const reset = useCallback(() => {
    engineRef.current?.reset();
  }, []);

  const skipPhase = useCallback(() => {
    engineRef.current?.skipPhase();
  }, []);

  const updateConfig = useCallback((patch: Partial<PomodoroConfig>) => {
    engineRef.current?.updateConfig(patch);
    updateUserPreferences({ pomodoro: patch });
  }, []);

  const setContext = useCallback((context?: PomodoroContextMeta) => {
    engineRef.current?.setContext(context);
  }, []);

  const setAmbientTrack = useCallback((trackId: string | null) => {
    engineRef.current?.updateConfig({ ambientTrackId: trackId });
    updateUserPreferences({ pomodoro: { ambientTrackId: trackId } });
    const snap = engineRef.current?.getSnapshot();
    if (snap && snap.status === 'running' && snap.phase === 'work') {
      mixerRef.current?.startAmbient(trackId, snap.config.ambientVolume);
    } else if (!trackId) {
      mixerRef.current?.stopAmbient();
    }
  }, []);

  const setMuted = useCallback((nextMuted: boolean) => {
    setMutedState(nextMuted);
    mixerRef.current?.setMuted(nextMuted);
    updateUserPreferences({ audioMuted: nextMuted });
  }, []);

  const playSfx = useCallback((trackId: string, volume?: number) => {
    return mixerRef.current?.playChime(trackId, volume) ?? false;
  }, []);

  return {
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
    refreshSessions,
  };
}
