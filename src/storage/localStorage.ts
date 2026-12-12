import type {
  AnimationMode,
  ByokAiConfig,
  DailyGoalSelection,
  ExamScheduleItem,
  Grade,
  PomodoroConfig,
  ReadingScale,
  SprintRecord,
  ThemeId,
  Track,
  UserPreferences,
  UserProfile,
} from '../types';
import { clearAllStores } from './indexedDb';

export const PREFERENCES_STORAGE_KEY = 'dershane_user_preferences_v1';
export const PREFS_CHANGED_EVENT = 'dershane:prefs-changed';

export const VALID_THEME_IDS: readonly ThemeId[] = [
  'saf-beyaz',
  'kagit-krem',
  'ada-cayi',
  'gun-isigi',
  'lavanta-sis',
  'kum-tasi',
  'gok-mavi',
  'sepya-kitap',
  'saf-siyah',
  'gece-murekkep',
  'orman-gece',
  'nordik-buz',
  'komur-mat',
  'gul-gece',
  'kahve-espressso',
  'okyanus-derin',
  'yuksek-kontrast',
] as const;

export const DEFAULT_THEME_ID: ThemeId = 'kagit-krem';

const DANGEROUS_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const MAX_SPRINT_HISTORY = 50;

const memoryStorage = new Map<string, string>();

/**
 * Recursively strips prototype-pollution keys (`__proto__`, `constructor`, `prototype`)
 * from parsed JSON objects and arrays.
 */
export function sanitizeJsonValue<T>(value: T): T {
  if (value === null || typeof value !== 'object') {
    return value;
  }
  if (Array.isArray(value)) {
    return value.map((item) => sanitizeJsonValue(item)) as unknown as T;
  }
  const clean: Record<string, unknown> = {};
  for (const key of Object.keys(value as Record<string, unknown>)) {
    if (DANGEROUS_KEYS.has(key)) {
      continue;
    }
    clean[key] = sanitizeJsonValue((value as Record<string, unknown>)[key]);
  }
  return clean as T;
}

export function safeJsonParse<T>(raw: string): T {
  const parsed = JSON.parse(raw, (key, val) =>
    DANGEROUS_KEYS.has(key) ? undefined : val
  ) as T;
  return sanitizeJsonValue(parsed);
}

function getNativeLocalStorage(): Storage | null {
  try {
    if (typeof globalThis === 'undefined' || !('localStorage' in globalThis)) {
      return null;
    }
    const storage = globalThis.localStorage;
    if (!storage) return null;
    const probeKey = '__dershane_probe__';
    storage.setItem(probeKey, '1');
    storage.removeItem(probeKey);
    return storage;
  } catch {
    return null;
  }
}

function dispatchPrefsChanged(prefs: UserPreferences): void {
  try {
    if (
      typeof window !== 'undefined' &&
      typeof window.dispatchEvent === 'function' &&
      typeof CustomEvent === 'function'
    ) {
      window.dispatchEvent(
        new CustomEvent<UserPreferences>(PREFS_CHANGED_EVENT, { detail: prefs })
      );
    }
  } catch {
    // Ignore event dispatch failures in non-browser runtimes
  }
}

export function getLocalValue<T>(key: string, fallback: T): T {
  const storage = getNativeLocalStorage();
  try {
    const raw = storage ? storage.getItem(key) : memoryStorage.get(key) ?? null;
    if (raw === null) {
      return fallback;
    }
    return safeJsonParse<T>(raw);
  } catch {
    return fallback;
  }
}

export function setLocalValue<T>(key: string, value: T): void {
  const serialized = JSON.stringify(sanitizeJsonValue(value));
  const storage = getNativeLocalStorage();
  if (storage) {
    try {
      storage.setItem(key, serialized);
      return;
    } catch {
      // fall through to in-memory storage if quota exceeded
    }
  }
  memoryStorage.set(key, serialized);
}

export function removeLocalValue(key: string): void {
  const storage = getNativeLocalStorage();
  if (storage) {
    try {
      storage.removeItem(key);
    } catch {
      // ignore
    }
  }
  memoryStorage.delete(key);
}

export function clearMemoryLocalStorage(): void {
  memoryStorage.clear();
}

export const DEFAULT_POMODORO_CONFIG: PomodoroConfig = {
  workMinutes: 25,
  shortBreakMinutes: 5,
  longBreakMinutes: 15,
  cyclesBeforeLongBreak: 4,
  autoStartBreaks: false,
  autoStartWork: false,
  alarmTrackId: 'bell-end',
  breakTrackId: 'break-chime',
  ambientTrackId: null,
  alarmVolume: 0.75,
  ambientVolume: 0.35,
};

export const DEFAULT_BYOK_AI_CONFIG: ByokAiConfig = {
  provider: 'none',
  endpoint: '',
  model: '',
  apiKey: '',
};

export function createDefaultUserProfile(nowIso?: string): UserProfile {
  const iso = nowIso ?? new Date().toISOString();
  return {
    mode: 'guest',
    firstName: 'Konuk Öğrenci',
    onboarded: false,
    createdAt: iso,
    updatedAt: iso,
  };
}

export function createDefaultUserPreferences(): UserPreferences {
  const nowIso = new Date().toISOString();
  return {
    selectedGrade: 9,
    selectedTrack: 'ortak',
    themeId: DEFAULT_THEME_ID,
    profile: createDefaultUserProfile(nowIso),
    animationMode: 'animated',
    readingScale: 'md',
    sidebarCollapsed: false,
    dailyActivity: {},
    lastVisitedPath: undefined,
    examSchedule: [],
    understoodTopics: [],
    bookmarkedTopics: [],
    topicNotes: {},
    sprintBestScore: 0,
    sprintHistory: [],
    pomodoro: { ...DEFAULT_POMODORO_CONFIG },
    byokAi: { ...DEFAULT_BYOK_AI_CONFIG },
    accessibility: {
      reducedMotion: false,
      highContrast: false,
      fontScale: 1,
    },
    examDefaults: {
      scoringMode: 'yks_net',
      questionCount: 20,
      durationMinutes: 30,
      showTimer: true,
    },
    audioMuted: false,
    updatedAt: nowIso,
  };
}

export interface PartialUserPreferences {
  selectedGrade?: UserPreferences['selectedGrade'];
  selectedTrack?: UserPreferences['selectedTrack'];
  themeId?: ThemeId;
  profile?: Partial<UserProfile>;
  animationMode?: AnimationMode;
  readingScale?: ReadingScale;
  sidebarCollapsed?: boolean;
  dailyActivity?: Record<string, number>;
  lastDailySplashDate?: string;
  dailyGoal?: DailyGoalSelection;
  lastVisitedPath?: string;
  examSchedule?: ExamScheduleItem[];
  understoodTopics?: string[];
  bookmarkedTopics?: string[];
  topicNotes?: Record<string, string>;
  sprintBestScore?: number;
  sprintHistory?: SprintRecord[];
  pomodoro?: Partial<PomodoroConfig>;
  byokAi?: Partial<ByokAiConfig>;
  accessibility?: Partial<UserPreferences['accessibility']>;
  examDefaults?: Partial<UserPreferences['examDefaults']>;
  audioMuted?: boolean;
}

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

function isValidThemeId(val: unknown): val is ThemeId {
  return (
    typeof val === 'string' &&
    (VALID_THEME_IDS as readonly string[]).includes(val)
  );
}

function isValidGrade(val: unknown): val is Grade {
  return val === 9 || val === 10 || val === 11;
}

function isValidTrack(val: unknown): val is Track {
  return (
    val === 'ortak' ||
    val === 'sayisal' ||
    val === 'esit_agirlik' ||
    val === 'sozel'
  );
}

function isValidAnimationMode(val: unknown): val is AnimationMode {
  return val === 'animated' || val === 'none';
}

function isValidReadingScale(val: unknown): val is ReadingScale {
  return val === 'sm' || val === 'md' || val === 'lg';
}

function sanitizeStringList(list: unknown, fallback: string[]): string[] {
  if (!Array.isArray(list)) return [...fallback];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of list) {
    if (typeof item === 'string' && item.trim().length > 0 && !seen.has(item)) {
      seen.add(item);
      out.push(item);
    }
  }
  return out;
}

function sanitizeDailyActivity(
  raw: unknown,
  fallback: Record<string, number>
): Record<string, number> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ...fallback };
  }
  const clean: Record<string, number> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (/^\d{4}-\d{2}-\d{2}$/.test(k) && typeof v === 'number' && Number.isFinite(v) && v >= 0) {
      clean[k] = Math.round(v);
    }
  }
  return clean;
}

function sanitizeTopicNotes(
  raw: unknown,
  fallback: Record<string, string>
): Record<string, string> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ...fallback };
  }
  const clean: Record<string, string> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (!DANGEROUS_KEYS.has(k) && typeof v === 'string' && v.trim().length > 0) {
      clean[k] = v;
    }
  }
  return clean;
}

function sanitizeExamSchedule(
  raw: unknown,
  fallback: ExamScheduleItem[]
): ExamScheduleItem[] {
  if (!Array.isArray(raw)) return [...fallback];
  const valid: ExamScheduleItem[] = [];
  for (const item of raw) {
    if (
      item &&
      typeof item === 'object' &&
      !Array.isArray(item) &&
      typeof (item as ExamScheduleItem).id === 'string' &&
      typeof (item as ExamScheduleItem).title === 'string' &&
      isValidGrade((item as ExamScheduleItem).grade) &&
      typeof (item as ExamScheduleItem).subjectId === 'string' &&
      typeof (item as ExamScheduleItem).dateISO === 'string'
    ) {
      valid.push({
        id: (item as ExamScheduleItem).id,
        title: (item as ExamScheduleItem).title.trim(),
        grade: (item as ExamScheduleItem).grade,
        subjectId: (item as ExamScheduleItem).subjectId,
        dateISO: (item as ExamScheduleItem).dateISO,
        notes:
          typeof (item as ExamScheduleItem).notes === 'string'
            ? (item as ExamScheduleItem).notes
            : undefined,
      });
    }
  }
  return valid.sort((a, b) => a.dateISO.localeCompare(b.dateISO));
}

function sanitizeSprintHistory(
  raw: unknown,
  fallback: SprintRecord[]
): SprintRecord[] {
  if (!Array.isArray(raw)) return [...fallback];
  const valid: SprintRecord[] = [];
  for (const item of raw) {
    if (
      item &&
      typeof item === 'object' &&
      !Array.isArray(item) &&
      typeof (item as SprintRecord).id === 'string' &&
      typeof (item as SprintRecord).dateISO === 'string' &&
      isValidGrade((item as SprintRecord).grade) &&
      typeof (item as SprintRecord).score === 'number'
    ) {
      valid.push({
        id: (item as SprintRecord).id,
        dateISO: (item as SprintRecord).dateISO,
        grade: (item as SprintRecord).grade,
        score: Math.max(0, Math.round((item as SprintRecord).score)),
        bestCombo: Math.max(0, Math.round((item as SprintRecord).bestCombo || 0)),
        answered: Math.max(0, Math.round((item as SprintRecord).answered || 0)),
      });
    }
  }
  return valid.slice(0, MAX_SPRINT_HISTORY);
}

export function mergeUserPreferences(
  base: UserPreferences,
  patchInput: PartialUserPreferences
): UserPreferences {
  const patch = sanitizeJsonValue(patchInput);
  const nowIso = new Date().toISOString();

  const nextPomodoro: PomodoroConfig = {
    ...base.pomodoro,
    ...(patch.pomodoro ?? {}),
  };
  nextPomodoro.workMinutes = clamp(nextPomodoro.workMinutes, 1, 180);
  nextPomodoro.shortBreakMinutes = clamp(nextPomodoro.shortBreakMinutes, 1, 60);
  nextPomodoro.longBreakMinutes = clamp(nextPomodoro.longBreakMinutes, 1, 90);
  nextPomodoro.cyclesBeforeLongBreak = Math.round(
    clamp(nextPomodoro.cyclesBeforeLongBreak, 1, 12)
  );
  nextPomodoro.alarmVolume = clamp(nextPomodoro.alarmVolume, 0, 1);
  nextPomodoro.ambientVolume = clamp(nextPomodoro.ambientVolume, 0, 1);

  const nextAccessibility = {
    ...base.accessibility,
    ...(patch.accessibility ?? {}),
  };
  nextAccessibility.fontScale = clamp(nextAccessibility.fontScale, 0.75, 2);

  const nextExamDefaults = {
    ...base.examDefaults,
    ...(patch.examDefaults ?? {}),
  };
  nextExamDefaults.questionCount = Math.round(
    clamp(nextExamDefaults.questionCount, 1, 200)
  );
  nextExamDefaults.durationMinutes = Math.round(
    clamp(nextExamDefaults.durationMinutes, 1, 300)
  );

  const mergedProfile: UserProfile = {
    ...base.profile,
    ...(patch.profile ?? {}),
    mode:
      patch.profile?.mode === 'named' || patch.profile?.mode === 'guest'
        ? patch.profile.mode
        : base.profile.mode,
    firstName:
      typeof patch.profile?.firstName === 'string' &&
      patch.profile.firstName.trim().length > 0
        ? patch.profile.firstName.trim()
        : base.profile.firstName,
    onboarded:
      typeof patch.profile?.onboarded === 'boolean'
        ? patch.profile.onboarded
        : base.profile.onboarded,
    createdAt:
      typeof patch.profile?.createdAt === 'string'
        ? patch.profile.createdAt
        : base.profile.createdAt,
    updatedAt:
      typeof patch.profile?.updatedAt === 'string'
        ? patch.profile.updatedAt
        : nowIso,
  };

  if (patch.profile && 'lastName' in patch.profile) {
    mergedProfile.lastName = patch.profile.lastName?.trim() || undefined;
  }
  if (patch.profile && 'school' in patch.profile) {
    mergedProfile.school = patch.profile.school?.trim() || undefined;
  }

  const nextHistory =
    patch.sprintHistory !== undefined
      ? sanitizeSprintHistory(patch.sprintHistory, base.sprintHistory)
      : base.sprintHistory;

  const historyBest = nextHistory.reduce((max, r) => Math.max(max, r.score), 0);
  const rawBest =
    typeof patch.sprintBestScore === 'number' && Number.isFinite(patch.sprintBestScore)
      ? Math.max(0, Math.round(patch.sprintBestScore))
      : base.sprintBestScore;

  return {
    selectedGrade: isValidGrade(patch.selectedGrade)
      ? patch.selectedGrade
      : base.selectedGrade,
    selectedTrack: isValidTrack(patch.selectedTrack)
      ? patch.selectedTrack
      : base.selectedTrack,
    themeId: isValidThemeId(patch.themeId) ? patch.themeId : base.themeId,
    profile: mergedProfile,
    animationMode: isValidAnimationMode(patch.animationMode)
      ? patch.animationMode
      : base.animationMode,
    readingScale: isValidReadingScale(patch.readingScale)
      ? patch.readingScale
      : base.readingScale,
    sidebarCollapsed:
      typeof patch.sidebarCollapsed === 'boolean'
        ? patch.sidebarCollapsed
        : base.sidebarCollapsed,
    dailyActivity:
      patch.dailyActivity !== undefined
        ? sanitizeDailyActivity(patch.dailyActivity, base.dailyActivity)
        : { ...base.dailyActivity },
    lastDailySplashDate:
      'lastDailySplashDate' in patch
        ? typeof patch.lastDailySplashDate === 'string' &&
          /^\d{4}-\d{2}-\d{2}$/.test(patch.lastDailySplashDate)
          ? patch.lastDailySplashDate
          : undefined
        : base.lastDailySplashDate,
    dailyGoal:
      'dailyGoal' in patch
        ? patch.dailyGoal &&
          typeof patch.dailyGoal.date === 'string' &&
          typeof patch.dailyGoal.id === 'string' &&
          typeof patch.dailyGoal.label === 'string'
          ? {
              date: patch.dailyGoal.date,
              id: patch.dailyGoal.id,
              label: patch.dailyGoal.label,
              targetCount: Math.max(1, Math.round(patch.dailyGoal.targetCount || 1)),
              route:
                typeof patch.dailyGoal.route === 'string'
                  ? patch.dailyGoal.route
                  : undefined,
            }
          : undefined
        : base.dailyGoal,
    lastVisitedPath:
      'lastVisitedPath' in patch
        ? typeof patch.lastVisitedPath === 'string'
          ? patch.lastVisitedPath
          : undefined
        : base.lastVisitedPath,
    examSchedule:
      patch.examSchedule !== undefined
        ? sanitizeExamSchedule(patch.examSchedule, base.examSchedule)
        : [...base.examSchedule],
    understoodTopics:
      patch.understoodTopics !== undefined
        ? sanitizeStringList(patch.understoodTopics, base.understoodTopics)
        : [...base.understoodTopics],
    bookmarkedTopics:
      patch.bookmarkedTopics !== undefined
        ? sanitizeStringList(patch.bookmarkedTopics, base.bookmarkedTopics)
        : [...base.bookmarkedTopics],
    topicNotes:
      patch.topicNotes !== undefined
        ? sanitizeTopicNotes(patch.topicNotes, base.topicNotes)
        : { ...base.topicNotes },
    sprintBestScore: Math.max(rawBest, historyBest),
    sprintHistory: nextHistory,
    pomodoro: nextPomodoro,
    byokAi: {
      ...base.byokAi,
      ...(patch.byokAi ?? {}),
    },
    accessibility: nextAccessibility,
    examDefaults: nextExamDefaults,
    audioMuted:
      typeof patch.audioMuted === 'boolean'
        ? patch.audioMuted
        : base.audioMuted,
    updatedAt: nowIso,
  };
}

export function getUserPreferences(): UserPreferences {
  const defaults = createDefaultUserPreferences();
  const stored = getLocalValue<PartialUserPreferences | null>(
    PREFERENCES_STORAGE_KEY,
    null
  );
  if (!stored || typeof stored !== 'object') {
    return defaults;
  }
  const merged = mergeUserPreferences(defaults, stored);
  if (typeof (stored as Partial<UserPreferences>).updatedAt === 'string') {
    merged.updatedAt = (stored as Partial<UserPreferences>).updatedAt as string;
  }
  return merged;
}

export function saveUserPreferences(prefs: UserPreferences): UserPreferences {
  const normalized = mergeUserPreferences(createDefaultUserPreferences(), prefs);
  setLocalValue(PREFERENCES_STORAGE_KEY, normalized);
  dispatchPrefsChanged(normalized);
  return normalized;
}

export function updateUserPreferences(
  patch: PartialUserPreferences
): UserPreferences {
  const current = getUserPreferences();
  const next = mergeUserPreferences(current, patch);
  setLocalValue(PREFERENCES_STORAGE_KEY, next);
  dispatchPrefsChanged(next);
  return next;
}

export function resetUserPreferences(): UserPreferences {
  const defaults = createDefaultUserPreferences();
  setLocalValue(PREFERENCES_STORAGE_KEY, defaults);
  dispatchPrefsChanged(defaults);
  return defaults;
}

// ---------------------------------------------------------------------------
// Profile & Onboarding Helpers
// ---------------------------------------------------------------------------

export function setUserProfile(
  profilePatch: Partial<UserProfile>
): UserPreferences {
  const nowIso = new Date().toISOString();
  return updateUserPreferences({
    profile: {
      ...profilePatch,
      updatedAt: nowIso,
    },
  });
}

export function enterAsGuest(
  grade: Grade,
  track?: Track
): UserPreferences {
  const nowIso = new Date().toISOString();
  const current = getUserPreferences();
  return updateUserPreferences({
    selectedGrade: grade,
    selectedTrack: track ?? (grade === 11 ? current.selectedTrack : 'ortak'),
    profile: {
      mode: 'guest',
      firstName: 'Konuk Öğrenci',
      lastName: undefined,
      school: undefined,
      onboarded: true,
      createdAt: current.profile.createdAt || nowIso,
      updatedAt: nowIso,
    },
  });
}

export interface ProfileOnboardingInput {
  firstName: string;
  lastName?: string;
  school?: string;
  grade: Grade;
  track?: Track;
}

export function enterWithProfile(
  input: ProfileOnboardingInput
): UserPreferences {
  const trimmedFirst = input.firstName.trim();
  if (!trimmedFirst) {
    throw new Error('Profil oluşturmak için ad alanı zorunludur.');
  }
  const nowIso = new Date().toISOString();
  const current = getUserPreferences();
  return updateUserPreferences({
    selectedGrade: input.grade,
    selectedTrack:
      input.track ?? (input.grade === 11 ? current.selectedTrack : 'ortak'),
    profile: {
      mode: 'named',
      firstName: trimmedFirst,
      lastName: input.lastName?.trim() || undefined,
      school: input.school?.trim() || undefined,
      onboarded: true,
      createdAt: current.profile.createdAt || nowIso,
      updatedAt: nowIso,
    },
  });
}

export function upgradeGuestToNamed(
  firstName: string,
  lastName?: string,
  school?: string
): UserPreferences {
  const trimmedFirst = firstName.trim();
  if (!trimmedFirst) {
    throw new Error('İsimli profile geçmek için ad alanı zorunludur.');
  }
  const nowIso = new Date().toISOString();
  const current = getUserPreferences();
  return updateUserPreferences({
    profile: {
      ...current.profile,
      mode: 'named',
      firstName: trimmedFirst,
      lastName: lastName !== undefined ? lastName.trim() || undefined : current.profile.lastName,
      school: school !== undefined ? school.trim() || undefined : current.profile.school,
      onboarded: true,
      updatedAt: nowIso,
    },
  });
}

// ---------------------------------------------------------------------------
// Daily Activity, 28-Day Heatmap & Streak Helpers
// ---------------------------------------------------------------------------

export function formatLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function recordDailyActivity(
  count = 1,
  dateISO?: string
): UserPreferences {
  const safeCount = Math.max(1, Math.round(Number.isFinite(count) ? count : 1));
  const dayKey =
    dateISO && /^\d{4}-\d{2}-\d{2}/.test(dateISO)
      ? dateISO.slice(0, 10)
      : formatLocalDateKey(new Date());

  const current = getUserPreferences();
  const nextDaily = {
    ...current.dailyActivity,
    [dayKey]: (current.dailyActivity[dayKey] ?? 0) + safeCount,
  };
  return updateUserPreferences({ dailyActivity: nextDaily });
}

export interface DailyActivityCell {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

function activityCountToLevel(count: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 9) return 3;
  return 4;
}

export function getLast28DaysActivity(
  dailyActivity?: Record<string, number>,
  referenceDate: Date = new Date()
): DailyActivityCell[] {
  const source = dailyActivity ?? getUserPreferences().dailyActivity;
  const cells: DailyActivityCell[] = [];
  const base = new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate()
  );

  for (let offset = 27; offset >= 0; offset -= 1) {
    const d = new Date(base);
    d.setDate(base.getDate() - offset);
    const key = formatLocalDateKey(d);
    const count = source[key] ?? 0;
    cells.push({
      date: key,
      count,
      level: activityCountToLevel(count),
    });
  }
  return cells;
}

export interface StreakStats {
  currentStreak: number;
  longestStreak: number;
  todayCount: number;
}

function parseDateKeyUtcMs(key: string): number {
  const [y, m, d] = key.split('-').map(Number);
  return Date.UTC(y, (m || 1) - 1, d || 1);
}

export function getStreakStats(
  dailyActivity?: Record<string, number>,
  referenceDate: Date = new Date()
): StreakStats {
  const source = dailyActivity ?? getUserPreferences().dailyActivity;
  const todayKey = formatLocalDateKey(referenceDate);
  const todayCount = source[todayKey] ?? 0;

  // Current streak: start at today if active, otherwise allow grace check from yesterday
  const cursor = new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate()
  );
  if (todayCount <= 0) {
    cursor.setDate(cursor.getDate() - 1);
  }

  let currentStreak = 0;
  while ((source[formatLocalDateKey(cursor)] ?? 0) > 0) {
    currentStreak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  // Longest streak across all recorded active days
  const activeDays = Object.entries(source)
    .filter(([, count]) => count > 0)
    .map(([key]) => key)
    .sort();

  let longestStreak = 0;
  let run = 0;
  let prevMs: number | null = null;
  const ONE_DAY_MS = 86_400_000;

  for (const key of activeDays) {
    const ms = parseDateKeyUtcMs(key);
    if (prevMs !== null && Math.round((ms - prevMs) / ONE_DAY_MS) === 1) {
      run += 1;
    } else {
      run = 1;
    }
    if (run > longestStreak) {
      longestStreak = run;
    }
    prevMs = ms;
  }

  return {
    currentStreak,
    longestStreak: Math.max(longestStreak, currentStreak),
    todayCount,
  };
}

// ---------------------------------------------------------------------------
// Topic Progress, Bookmarks, Notes, Exam Schedule & Sprint Helpers
// ---------------------------------------------------------------------------

export function toggleTopicUnderstood(topicId: string): UserPreferences {
  const current = getUserPreferences();
  const exists = current.understoodTopics.includes(topicId);
  const nextList = exists
    ? current.understoodTopics.filter((id) => id !== topicId)
    : [...current.understoodTopics, topicId];
  const updated = updateUserPreferences({ understoodTopics: nextList });
  if (!exists) {
    return recordDailyActivity(1);
  }
  return updated;
}

export function toggleTopicBookmark(topicId: string): UserPreferences {
  const current = getUserPreferences();
  const exists = current.bookmarkedTopics.includes(topicId);
  const nextList = exists
    ? current.bookmarkedTopics.filter((id) => id !== topicId)
    : [...current.bookmarkedTopics, topicId];
  return updateUserPreferences({ bookmarkedTopics: nextList });
}

export function setTopicNote(topicId: string, note: string): UserPreferences {
  const current = getUserPreferences();
  const nextNotes = { ...current.topicNotes };
  if (note.trim().length === 0) {
    delete nextNotes[topicId];
  } else {
    nextNotes[topicId] = note;
  }
  return updateUserPreferences({ topicNotes: nextNotes });
}

export function saveExamScheduleItem(item: ExamScheduleItem): UserPreferences {
  const current = getUserPreferences();
  const filtered = current.examSchedule.filter((e) => e.id !== item.id);
  const nextSchedule = [...filtered, item].sort((a, b) =>
    a.dateISO.localeCompare(b.dateISO)
  );
  return updateUserPreferences({ examSchedule: nextSchedule });
}

export function deleteExamScheduleItem(id: string): UserPreferences {
  const current = getUserPreferences();
  const nextSchedule = current.examSchedule.filter((e) => e.id !== id);
  return updateUserPreferences({ examSchedule: nextSchedule });
}

export function recordSprintResult(record: SprintRecord): UserPreferences {
  const current = getUserPreferences();
  const nextHistory = [
    record,
    ...current.sprintHistory.filter((r) => r.id !== record.id),
  ].slice(0, MAX_SPRINT_HISTORY);
  const nextBest = Math.max(current.sprintBestScore, record.score);
  const dayKey =
    record.dateISO && /^\d{4}-\d{2}-\d{2}/.test(record.dateISO)
      ? record.dateISO.slice(0, 10)
      : formatLocalDateKey(new Date());
  const nextDaily = {
    ...current.dailyActivity,
    [dayKey]: (current.dailyActivity[dayKey] ?? 0) + 1,
  };
  return updateUserPreferences({
    sprintBestScore: nextBest,
    sprintHistory: nextHistory,
    dailyActivity: nextDaily,
  });
}

// ---------------------------------------------------------------------------
// Storage Telemetry & Reset Helpers
// ---------------------------------------------------------------------------

export function getLocalStorageUsageBytes(): number {
  const storage = getNativeLocalStorage();
  const encoder =
    typeof TextEncoder !== 'undefined' ? new TextEncoder() : null;
  const byteLen = (str: string): number =>
    encoder ? encoder.encode(str).length : str.length * 2;

  let total = 0;
  if (storage) {
    try {
      for (let i = 0; i < storage.length; i += 1) {
        const key = storage.key(i);
        if (key !== null) {
          const val = storage.getItem(key) ?? '';
          total += byteLen(key) + byteLen(val);
        }
      }
      return total;
    } catch {
      // fall through to memoryStorage
    }
  }

  for (const [key, val] of memoryStorage.entries()) {
    total += byteLen(key) + byteLen(val);
  }
  return total;
}

/**
 * Clears all study progress (IndexedDB stores + activity/topics/schedule/sprint history)
 * while preserving user profile, theme, accessibility, and Pomodoro/BYOK settings.
 */
export async function resetProgressOnly(): Promise<UserPreferences> {
  await clearAllStores();
  return updateUserPreferences({
    dailyActivity: {},
    lastVisitedPath: undefined,
    examSchedule: [],
    understoodTopics: [],
    bookmarkedTopics: [],
    topicNotes: {},
    sprintBestScore: 0,
    sprintHistory: [],
  });
}

/**
 * Wipes all local data across IndexedDB and localStorage, restoring fresh defaults.
 */
export async function resetAllLocalData(): Promise<UserPreferences> {
  await clearAllStores();
  removeLocalValue(PREFERENCES_STORAGE_KEY);
  return resetUserPreferences();
}
