import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import React from 'react';
import { cleanup, render, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import fs from 'node:fs';
import path from 'node:path';
import {
  THEMES,
  LIGHT_THEMES,
  DARK_THEMES,
  DEFAULT_THEME_ID,
  applyThemeToDocument,
  applyMotionModeToDocument,
  applyReadingScaleToDocument,
  resolveThemeId,
} from '../src/data/themes';
import {
  clearAllStores,
  clearMemoryLocalStorage,
  deleteExamScheduleItem,
  enterAsGuest,
  enterWithProfile,
  getLast28DaysActivity,
  getLocalStorageUsageBytes,
  getStreakStats,
  getUserPreferences,
  importBackup,
  recordDailyActivity,
  recordSprintResult,
  resetMemoryFallback,
  resetProgressOnly,
  resetUserPreferences,
  safeJsonParse,
  sanitizeJsonValue,
  saveExamScheduleItem,
  setTopicNote,
  toggleTopicBookmark,
  toggleTopicUnderstood,
  upgradeGuestToNamed,
  validateBackup,
} from '../src/storage';
import {
  clearCurriculumMemoryCache,
  getLoadedGradesInCache,
  loadGradeCurriculum,
} from '../src/data/curriculum';

import { LandingPage } from '../src/pages/LandingPage';
import { HomePage } from '../src/pages/HomePage';
import { QuestionBankPage } from '../src/pages/QuestionBankPage';
import { ExamPage } from '../src/pages/ExamPage';
import { ErrorBoxPage } from '../src/pages/ErrorBoxPage';
import { FlashcardsPage } from '../src/pages/FlashcardsPage';
import { WrittenExamPage } from '../src/pages/WrittenExamPage';
import { SprintPage } from '../src/pages/SprintPage';
import { SimulationsPage } from '../src/pages/SimulationsPage';
import { PomodoroPage } from '../src/pages/PomodoroPage';
import { SettingsPage } from '../src/pages/SettingsPage';
import { GlossaryPage } from '../src/pages/GlossaryPage';
import { SchedulePage } from '../src/pages/SchedulePage';
import { SkillTreePage } from '../src/pages/SkillTreePage';
import { AnalyticsPage } from '../src/pages/AnalyticsPage';
import { DuelPage } from '../src/pages/DuelPage';
import { CommunityPage } from '../src/pages/CommunityPage';
import { LegalPage } from '../src/pages/LegalPage';
import { NotFoundPage } from '../src/pages/NotFoundPage';

const ROOT_DIR = path.resolve(__dirname, '..');

function hexLuminance(hex: string): number {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const toLinear = (c: number) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function contrastRatio(hexA: string, hexB: string): number {
  const l1 = hexLuminance(hexA);
  const l2 = hexLuminance(hexB);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

beforeEach(async () => {
  resetMemoryFallback();
  await clearAllStores();
  clearMemoryLocalStorage();
  clearCurriculumMemoryCache();
  if (typeof localStorage !== 'undefined') {
    localStorage.clear();
  }
  resetUserPreferences();
  document.documentElement.removeAttribute('data-theme');
  document.documentElement.removeAttribute('data-motion');
  document.documentElement.removeAttribute('data-reduced-motion');
  document.documentElement.removeAttribute('data-reading-scale');
  document.documentElement.removeAttribute('data-theme-switching');
});

afterEach(() => {
  cleanup();
});

describe('17 Themes (15 Eye-Friendly + Pure White/Black) & Low-RAM CSS Hooks', () => {
  it('defines 8 light and 9 dark themes with WCAG AA+ contrast (15 glare-free + saf-beyaz/saf-siyah)', () => {
    expect(THEMES).toHaveLength(17);
    expect(LIGHT_THEMES).toHaveLength(8);
    expect(DARK_THEMES).toHaveLength(9);
    expect(DEFAULT_THEME_ID).toBe('kagit-krem');

    const ids = new Set(THEMES.map((t) => t.id));
    expect(ids.size).toBe(17);
    expect(ids.has('saf-beyaz')).toBe(true);
    expect(ids.has('saf-siyah')).toBe(true);

    const themesCss = fs.readFileSync(path.join(ROOT_DIR, 'src/styles/themes.css'), 'utf-8');
    const tokensCss = fs.readFileSync(path.join(ROOT_DIR, 'src/styles/tokens.css'), 'utf-8');

    // Low-RAM CSS hooks present
    expect(tokensCss).toMatch(/\[data-motion=['"]none['"]\]/);
    expect(tokensCss).toContain('[data-theme-switching]');
    expect(tokensCss).toMatch(/\[data-reading-scale=['"]sm['"]\]/);
    expect(tokensCss).toMatch(/\[data-reading-scale=['"]md['"]\]/);
    expect(tokensCss).toMatch(/\[data-reading-scale=['"]lg['"]\]/);
    expect(tokensCss).toContain('prefers-reduced-motion: reduce');

    for (const theme of THEMES) {
      expect(themesCss).toMatch(new RegExp(`\\[data-theme=['"]${theme.id}['"]\\]`));
      const [bg, surface, text, accent] = theme.swatches;

      // Eye-friendly themes (all except explicit pure monochrome saf-beyaz/saf-siyah) avoid pure #000000/#ffffff glare
      if (theme.id !== 'saf-beyaz' && theme.id !== 'saf-siyah') {
        for (const hex of [bg, surface, text]) {
          const lower = hex.toLowerCase();
          expect(lower, `${theme.id} has harsh pure black`).not.toBe('#000000');
          expect(lower, `${theme.id} has harsh pure white`).not.toBe('#ffffff');
        }
      }

      // WCAG AA body text contrast >= 4.5:1 against both bg and surface
      expect(
        contrastRatio(bg, text),
        `${theme.id} bg/text contrast below AA`,
      ).toBeGreaterThanOrEqual(4.5);
      expect(
        contrastRatio(surface, text),
        `${theme.id} surface/text contrast below AA`,
      ).toBeGreaterThanOrEqual(4.5);
      // Accent contrast >= 3.0:1 against surface
      expect(
        contrastRatio(surface, accent),
        `${theme.id} surface/accent contrast below 3:1`,
      ).toBeGreaterThanOrEqual(3.0);
    }

    // Check alias resolution and fallback
    expect(resolveThemeId('kahve-espresso')).toBe('kahve-espressso');
    expect(resolveThemeId('nonexistent')).toBe(DEFAULT_THEME_ID);

    // Self-hosted offline variable fonts exist
    const expectedFonts = [
      'bricolage-grotesque-latin.woff2',
      'bricolage-grotesque-latin-ext.woff2',
      'atkinson-hyperlegible-next-latin.woff2',
      'atkinson-hyperlegible-next-latin-ext.woff2',
      'jetbrains-mono-latin.woff2',
      'jetbrains-mono-latin-ext.woff2',
    ];
    for (const fontFile of expectedFonts) {
      const fullPath = path.join(ROOT_DIR, 'public/fonts', fontFile);
      expect(fs.existsSync(fullPath), `Missing font: ${fontFile}`).toBe(true);
      expect(fs.statSync(fullPath).size).toBeGreaterThan(5000);
    }
  });

  it('applies theme, motion mode, and reading scale cleanly to documentElement', () => {
    const applied = applyThemeToDocument('orman-gece', {
      persist: true,
      suppressTransitions: false,
    });
    expect(applied).toBe('orman-gece');
    expect(document.documentElement.getAttribute('data-theme')).toBe('orman-gece');
    expect(document.documentElement.style.colorScheme).toBe('dark');
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    expect(metaTheme?.getAttribute('content')).toBe('#1d2420');

    applyMotionModeToDocument('none');
    expect(document.documentElement.getAttribute('data-motion')).toBe('none');
    expect(document.documentElement.getAttribute('data-reduced-motion')).toBe('true');

    applyMotionModeToDocument('animated');
    expect(document.documentElement.getAttribute('data-motion')).toBeNull();

    applyReadingScaleToDocument('lg');
    expect(document.documentElement.getAttribute('data-reading-scale')).toBe('lg');
  });
});

describe('Onboarding, Profile, Activity Heatmap, Schedule, Sprint & Security Sanitization', () => {
  it('handles guest onboarding, named profile with optional surname, and lossless guest-to-named upgrade', async () => {
    const guestPrefs = enterAsGuest(10);
    expect(guestPrefs.selectedGrade).toBe(10);
    expect(guestPrefs.profile.mode).toBe('guest');
    expect(guestPrefs.profile.onboarded).toBe(true);

    // Record progress as guest
    toggleTopicUnderstood('mat10-u1-t1');
    toggleTopicBookmark('mat10-u1-t1');
    setTopicNote('mat10-u1-t1', 'Polinom bölme kuralı');

    // Upgrade to named profile without surname -> preserves progress
    const upgraded = upgradeGuestToNamed('Zeynep');
    expect(upgraded.profile.mode).toBe('named');
    expect(upgraded.profile.firstName).toBe('Zeynep');
    expect(upgraded.profile.lastName).toBeUndefined();
    expect(upgraded.understoodTopics).toContain('mat10-u1-t1');
    expect(upgraded.bookmarkedTopics).toContain('mat10-u1-t1');
    expect(upgraded.topicNotes['mat10-u1-t1']).toBe('Polinom bölme kuralı');

    // Named onboarding with optional surname & school
    const named = enterWithProfile({
      firstName: 'Kerem',
      lastName: 'Yılmaz',
      school: 'Atatürk Fen Lisesi',
      grade: 11,
      track: 'sayisal',
    });
    expect(named.selectedGrade).toBe(11);
    expect(named.selectedTrack).toBe('sayisal');
    expect(named.profile.firstName).toBe('Kerem');
    expect(named.profile.lastName).toBe('Yılmaz');
    expect(named.profile.school).toBe('Atatürk Fen Lisesi');

    // Reset progress only keeps profile & theme
    const afterProgressReset = await resetProgressOnly();
    expect(afterProgressReset.profile.firstName).toBe('Kerem');
    expect(afterProgressReset.understoodTopics).toHaveLength(0);
    expect(getLocalStorageUsageBytes()).toBeGreaterThan(0);
  });

  it('tracks 28-day heatmap, streaks, exam schedule, sprint history, and lazy grade LRU cache', async () => {
    const refDate = new Date(2026, 4, 10); // 2026-05-10
    recordDailyActivity(3, '2026-05-08');
    recordDailyActivity(6, '2026-05-09');
    recordDailyActivity(10, '2026-05-10');

    const heatmap = getLast28DaysActivity(undefined, refDate);
    expect(heatmap).toHaveLength(28);
    expect(heatmap[27].date).toBe('2026-05-10');
    expect(heatmap[27].count).toBe(10);
    expect(heatmap[27].level).toBe(4);
    expect(heatmap[26].level).toBe(3);
    expect(heatmap[25].level).toBe(2);

    const streak = getStreakStats(undefined, refDate);
    expect(streak.currentStreak).toBe(3);
    expect(streak.longestStreak).toBe(3);
    expect(streak.todayCount).toBe(10);

    // Exam schedule
    saveExamScheduleItem({
      id: 'ex-1',
      title: '1. Dönem 2. Matematik Yazılısı',
      grade: 10,
      subjectId: 'matematik',
      dateISO: '2026-05-20',
    });
    expect(getUserPreferences().examSchedule).toHaveLength(1);
    deleteExamScheduleItem('ex-1');
    expect(getUserPreferences().examSchedule).toHaveLength(0);

    // Sprint history
    recordSprintResult({
      id: 'sp-1',
      dateISO: '2026-05-10T10:00:00.000Z',
      grade: 10,
      score: 14,
      bestCombo: 5,
      answered: 18,
    });
    expect(getUserPreferences().sprintBestScore).toBe(14);
    expect(getUserPreferences().sprintHistory).toHaveLength(1);

    // Lazy curriculum LRU cache (max 2 grades kept in RAM)
    await loadGradeCurriculum(9);
    await loadGradeCurriculum(10);
    expect(getLoadedGradesInCache()).toEqual([9, 10]);
    await loadGradeCurriculum(11);
    expect(getLoadedGradesInCache()).toEqual([10, 11]); // Grade 9 evicted
    clearCurriculumMemoryCache();
    expect(getLoadedGradesInCache()).toEqual([]);
  });

  it('strips __proto__, constructor, and prototype keys in localStorage and backup import', async () => {
    const maliciousJson =
      '{"__proto__":{"polluted":true},"constructor":{"prototype":{"evil":1}},"safe":"ok"}';
    const parsed = safeJsonParse<Record<string, unknown>>(maliciousJson);
    expect(parsed?.safe).toBe('ok');
    expect(Object.prototype.hasOwnProperty.call(parsed, '__proto__')).toBe(false);
    expect(Object.prototype.hasOwnProperty.call(parsed, 'constructor')).toBe(false);
    expect(({} as Record<string, unknown>).polluted).toBeUndefined();

    const nestedClean = sanitizeJsonValue(JSON.parse(maliciousJson));
    expect(Object.prototype.hasOwnProperty.call(nestedClean, '__proto__')).toBe(false);

    const maliciousBackup =
      '{"schemaVersion":1,"app":"online-dershane","exportedAt":"2026-05-01T00:00:00.000Z","__proto__":{"pwned":true},"preferences":{"selectedGrade":10,"topicNotes":{"__proto__":"bad","mat-1":"good"}},"stores":{"userQuestions":[],"examSessions":[],"errorBox":[],"flashcardStates":[],"telemetry":[],"adaptiveRatings":[],"openEndedSubmissions":[],"pomodoroSessions":[],"duelMatches":[],"qaItems":[],"skillProgress":[]}}';
    const validation = validateBackup(maliciousBackup);
    expect(validation.valid).toBe(true);
    const imported = await importBackup(maliciousBackup, 'replace');
    expect(imported.success).toBe(true);
    expect(({} as Record<string, unknown>).pwned).toBeUndefined();
    expect(getUserPreferences().topicNotes['mat-1']).toBe('good');
    expect(
      Object.prototype.hasOwnProperty.call(getUserPreferences().topicNotes, '__proto__'),
    ).toBe(false);
  });
});

describe('UI Page Smoke Render & Single H1 Compliance', () => {
  const PAGE_CASES: Array<{
    name: string;
    route: string;
    component: React.ComponentType;
    onboarded?: boolean;
  }> = [
    { name: 'LandingPage', route: '/tanitim', component: LandingPage, onboarded: false },
    { name: 'HomePage (pre-onboarding)', route: '/', component: HomePage, onboarded: false },
    { name: 'HomePage (onboarded Kampüs)', route: '/', component: HomePage, onboarded: true },
    { name: 'QuestionBankPage', route: '/soru-bankasi', component: QuestionBankPage, onboarded: true },
    { name: 'ExamPage', route: '/deneme', component: ExamPage, onboarded: true },
    { name: 'ErrorBoxPage', route: '/hata-kutusu', component: ErrorBoxPage, onboarded: true },
    { name: 'FlashcardsPage', route: '/flashkartlar', component: FlashcardsPage, onboarded: true },
    { name: 'WrittenExamPage', route: '/yazili', component: WrittenExamPage, onboarded: true },
    { name: 'SprintPage', route: '/sprint', component: SprintPage, onboarded: true },
    { name: 'SimulationsPage', route: '/simulasyonlar', component: SimulationsPage, onboarded: true },
    { name: 'PomodoroPage', route: '/pomodoro', component: PomodoroPage, onboarded: true },
    { name: 'SettingsPage', route: '/ayarlar', component: SettingsPage, onboarded: true },
    { name: 'GlossaryPage', route: '/sozluk', component: GlossaryPage, onboarded: true },
    { name: 'SchedulePage', route: '/takvim', component: SchedulePage, onboarded: true },
    { name: 'SkillTreePage', route: '/yetenek-agaci', component: SkillTreePage, onboarded: true },
    { name: 'AnalyticsPage', route: '/analiz', component: AnalyticsPage, onboarded: true },
    { name: 'DuelPage', route: '/duello', component: DuelPage, onboarded: true },
    { name: 'CommunityPage', route: '/topluluk', component: CommunityPage, onboarded: true },
    { name: 'LegalPage', route: '/yasal', component: LegalPage, onboarded: false },
    { name: 'NotFoundPage', route: '/olmayan', component: NotFoundPage, onboarded: true },
  ];

  for (const testCase of PAGE_CASES) {
    it(`renders ${testCase.name} cleanly with exactly one <h1> and zero MTAL/MESEM text`, async () => {
      if (testCase.onboarded) {
        enterWithProfile({ firstName: 'Deniz', grade: 9 });
      }

      const { container } = render(
        React.createElement(
          MemoryRouter,
          { initialEntries: [testCase.route] },
          React.createElement(testCase.component),
        ),
      );

      await waitFor(() => {
        const h1s = container.querySelectorAll('h1');
        expect(h1s.length, `${testCase.name} must render exactly 1 <h1>`).toBe(1);
        expect(h1s[0].textContent?.trim().length).toBeGreaterThan(2);
      });

      const renderedText = container.textContent ?? '';
      expect(renderedText).not.toMatch(/\b(mtal|mesem)\b/i);
    });
  }
});
