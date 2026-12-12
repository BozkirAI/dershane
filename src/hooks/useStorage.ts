import { useCallback, useEffect, useMemo, useState } from 'react';
import type {
  AnimationMode,
  ExamScheduleItem,
  Grade,
  ReadingScale,
  SprintRecord,
  ThemeId,
  Track,
  UserPreferences,
  UserProfile,
} from '../types';
import {
  deleteExamScheduleItem as deleteExamScheduleItemStore,
  downloadBackupFile,
  enterAsGuest as enterAsGuestStore,
  enterWithProfile as enterWithProfileStore,
  exportBackup,
  getLast28DaysActivity,
  getLocalStorageUsageBytes,
  getStreakStats,
  getUserPreferences,
  importBackup,
  isUsingMemoryFallback,
  PREFERENCES_STORAGE_KEY,
  PREFS_CHANGED_EVENT,
  recordDailyActivity as recordDailyActivityStore,
  recordSprintResult as recordSprintResultStore,
  resetAllLocalData as resetAllLocalDataStore,
  resetProgressOnly as resetProgressOnlyStore,
  resetUserPreferences,
  saveExamScheduleItem as saveExamScheduleItemStore,
  serializeBackup,
  setTopicNote as setTopicNoteStore,
  setUserProfile as setUserProfileStore,
  toggleTopicBookmark as toggleTopicBookmarkStore,
  toggleTopicUnderstood as toggleTopicUnderstoodStore,
  updateUserPreferences,
  upgradeGuestToNamed as upgradeGuestToNamedStore,
  type BackupImportResult,
  type BackupPayload,
  type BackupRestoreMode,
  type DailyActivityCell,
  type PartialUserPreferences,
  type ProfileOnboardingInput,
  type StreakStats,
} from '../storage';

export interface UseStorageReturn {
  preferences: UserPreferences;
  updatePreferences: (patch: PartialUserPreferences) => UserPreferences;
  resetPreferences: () => UserPreferences;
  setTheme: (themeId: ThemeId) => UserPreferences;
  setAnimationMode: (mode: AnimationMode) => UserPreferences;
  setReadingScale: (scale: ReadingScale) => UserPreferences;
  setSidebarCollapsed: (collapsed: boolean) => UserPreferences;
  setUserProfile: (patch: Partial<UserProfile>) => UserPreferences;
  enterAsGuest: (grade: Grade, track?: Track) => UserPreferences;
  enterWithProfile: (input: ProfileOnboardingInput) => UserPreferences;
  upgradeGuestToNamed: (
    firstName: string,
    lastName?: string,
    school?: string
  ) => UserPreferences;
  recordDailyActivity: (count?: number, dateISO?: string) => UserPreferences;
  last28DaysActivity: DailyActivityCell[];
  streakStats: StreakStats;
  toggleTopicUnderstood: (topicId: string) => UserPreferences;
  toggleTopicBookmark: (topicId: string) => UserPreferences;
  setTopicNote: (topicId: string, note: string) => UserPreferences;
  saveExamScheduleItem: (item: ExamScheduleItem) => UserPreferences;
  deleteExamScheduleItem: (id: string) => UserPreferences;
  recordSprintResult: (record: SprintRecord) => UserPreferences;
  storageUsageBytes: number;
  resetProgressOnly: () => Promise<UserPreferences>;
  resetAllLocalData: () => Promise<UserPreferences>;
  exportJsonBackup: () => Promise<{ payload: BackupPayload; json: string }>;
  importJsonBackup: (
    rawOrJson: string | BackupPayload,
    mode?: BackupRestoreMode
  ) => Promise<BackupImportResult>;
  downloadBackup: (filename?: string) => Promise<BackupPayload>;
  isBusy: boolean;
  lastImportResult: BackupImportResult | null;
  usingMemoryFallback: boolean;
}

export function useStorage(): UseStorageReturn {
  const [preferences, setPreferences] = useState<UserPreferences>(() =>
    getUserPreferences()
  );
  const [storageUsageBytes, setStorageUsageBytes] = useState<number>(() =>
    getLocalStorageUsageBytes()
  );
  const [isBusy, setIsBusy] = useState(false);
  const [lastImportResult, setLastImportResult] =
    useState<BackupImportResult | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleCustomPrefsChange = (event: Event) => {
      const detail = (event as CustomEvent<UserPreferences>).detail;
      setPreferences(detail ?? getUserPreferences());
      setStorageUsageBytes(getLocalStorageUsageBytes());
    };

    const handleNativeStorage = (event: StorageEvent) => {
      if (event.key === null || event.key === PREFERENCES_STORAGE_KEY) {
        setPreferences(getUserPreferences());
        setStorageUsageBytes(getLocalStorageUsageBytes());
      }
    };

    window.addEventListener(PREFS_CHANGED_EVENT, handleCustomPrefsChange);
    window.addEventListener('storage', handleNativeStorage);
    return () => {
      window.removeEventListener(PREFS_CHANGED_EVENT, handleCustomPrefsChange);
      window.removeEventListener('storage', handleNativeStorage);
    };
  }, []);

  const syncLocal = useCallback((next: UserPreferences) => {
    setPreferences(next);
    setStorageUsageBytes(getLocalStorageUsageBytes());
    return next;
  }, []);

  const updatePreferences = useCallback(
    (patch: PartialUserPreferences) => syncLocal(updateUserPreferences(patch)),
    [syncLocal]
  );

  const resetPreferences = useCallback(
    () => syncLocal(resetUserPreferences()),
    [syncLocal]
  );

  const setTheme = useCallback(
    (themeId: ThemeId) => syncLocal(updateUserPreferences({ themeId })),
    [syncLocal]
  );

  const setAnimationMode = useCallback(
    (animationMode: AnimationMode) =>
      syncLocal(updateUserPreferences({ animationMode })),
    [syncLocal]
  );

  const setReadingScale = useCallback(
    (readingScale: ReadingScale) =>
      syncLocal(updateUserPreferences({ readingScale })),
    [syncLocal]
  );

  const setSidebarCollapsed = useCallback(
    (sidebarCollapsed: boolean) =>
      syncLocal(updateUserPreferences({ sidebarCollapsed })),
    [syncLocal]
  );

  const setUserProfile = useCallback(
    (patch: Partial<UserProfile>) => syncLocal(setUserProfileStore(patch)),
    [syncLocal]
  );

  const enterAsGuest = useCallback(
    (grade: Grade, track?: Track) =>
      syncLocal(enterAsGuestStore(grade, track)),
    [syncLocal]
  );

  const enterWithProfile = useCallback(
    (input: ProfileOnboardingInput) =>
      syncLocal(enterWithProfileStore(input)),
    [syncLocal]
  );

  const upgradeGuestToNamed = useCallback(
    (firstName: string, lastName?: string, school?: string) =>
      syncLocal(upgradeGuestToNamedStore(firstName, lastName, school)),
    [syncLocal]
  );

  const recordDailyActivity = useCallback(
    (count = 1, dateISO?: string) =>
      syncLocal(recordDailyActivityStore(count, dateISO)),
    [syncLocal]
  );

  const toggleTopicUnderstood = useCallback(
    (topicId: string) => syncLocal(toggleTopicUnderstoodStore(topicId)),
    [syncLocal]
  );

  const toggleTopicBookmark = useCallback(
    (topicId: string) => syncLocal(toggleTopicBookmarkStore(topicId)),
    [syncLocal]
  );

  const setTopicNote = useCallback(
    (topicId: string, note: string) =>
      syncLocal(setTopicNoteStore(topicId, note)),
    [syncLocal]
  );

  const saveExamScheduleItem = useCallback(
    (item: ExamScheduleItem) => syncLocal(saveExamScheduleItemStore(item)),
    [syncLocal]
  );

  const deleteExamScheduleItem = useCallback(
    (id: string) => syncLocal(deleteExamScheduleItemStore(id)),
    [syncLocal]
  );

  const recordSprintResult = useCallback(
    (record: SprintRecord) => syncLocal(recordSprintResultStore(record)),
    [syncLocal]
  );

  const resetProgressOnly = useCallback(async () => {
    setIsBusy(true);
    try {
      const next = await resetProgressOnlyStore();
      return syncLocal(next);
    } finally {
      setIsBusy(false);
    }
  }, [syncLocal]);

  const resetAllLocalData = useCallback(async () => {
    setIsBusy(true);
    try {
      const next = await resetAllLocalDataStore();
      return syncLocal(next);
    } finally {
      setIsBusy(false);
    }
  }, [syncLocal]);

  const exportJsonBackup = useCallback(async () => {
    setIsBusy(true);
    try {
      const payload = await exportBackup();
      return { payload, json: serializeBackup(payload) };
    } finally {
      setIsBusy(false);
    }
  }, []);

  const importJsonBackup = useCallback(
    async (
      rawOrJson: string | BackupPayload,
      mode: BackupRestoreMode = 'merge'
    ) => {
      setIsBusy(true);
      try {
        const result = await importBackup(rawOrJson, mode);
        setLastImportResult(result);
        syncLocal(getUserPreferences());
        return result;
      } finally {
        setIsBusy(false);
      }
    },
    [syncLocal]
  );

  const downloadBackup = useCallback(async (filename?: string) => {
    setIsBusy(true);
    try {
      return await downloadBackupFile(filename);
    } finally {
      setIsBusy(false);
    }
  }, []);

  const last28DaysActivity = useMemo(
    () => getLast28DaysActivity(preferences.dailyActivity),
    [preferences.dailyActivity]
  );

  const streakStats = useMemo(
    () => getStreakStats(preferences.dailyActivity),
    [preferences.dailyActivity]
  );

  return {
    preferences,
    updatePreferences,
    resetPreferences,
    setTheme,
    setAnimationMode,
    setReadingScale,
    setSidebarCollapsed,
    setUserProfile,
    enterAsGuest,
    enterWithProfile,
    upgradeGuestToNamed,
    recordDailyActivity,
    last28DaysActivity,
    streakStats,
    toggleTopicUnderstood,
    toggleTopicBookmark,
    setTopicNote,
    saveExamScheduleItem,
    deleteExamScheduleItem,
    recordSprintResult,
    storageUsageBytes,
    resetProgressOnly,
    resetAllLocalData,
    exportJsonBackup,
    importJsonBackup,
    downloadBackup,
    isBusy,
    lastImportResult,
    usingMemoryFallback: isUsingMemoryFallback(),
  };
}
