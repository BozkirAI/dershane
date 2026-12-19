import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './styles/tokens.css';
import './styles/themes.css';
import './styles/base.css';
import './styles/components.css';
import { applyThemeToDocument } from './data/themes';
import { getUserPreferences, PREFS_CHANGED_EVENT } from './storage';
import type { UserPreferences } from './types';
import { App } from './App';

if (typeof window !== 'undefined') {
  try {
    const redirect = window.sessionStorage.getItem('bozkiredu_spa_redirect');
    if (redirect && redirect.startsWith('/')) {
      window.sessionStorage.removeItem('bozkiredu_spa_redirect');
      window.history.replaceState(null, '', redirect);
    }
  } catch {
    // Ignore storage access errors in restricted browsing contexts.
  }
}

function applyPreferencesToDocument(
  prefs: UserPreferences,
  suppressTransitions: boolean,
): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;

  applyThemeToDocument(prefs.themeId, {
    persist: false,
    suppressTransitions,
  });

  const motionDisabled =
    prefs.animationMode === 'none' || prefs.accessibility.reducedMotion;
  root.setAttribute('data-motion', motionDisabled ? 'none' : 'animated');
  root.setAttribute('data-reduced-motion', motionDisabled ? 'true' : 'false');
  root.setAttribute('data-reading-scale', prefs.readingScale);
  root.style.setProperty(
    '--font-scale',
    String(prefs.accessibility.fontScale || 1),
  );
}

const initialPrefs = getUserPreferences();
applyPreferencesToDocument(initialPrefs, false);

if (typeof window !== 'undefined') {
  window.addEventListener(PREFS_CHANGED_EVENT, (event) => {
    const detail = (event as CustomEvent<UserPreferences>).detail;
    applyPreferencesToDocument(detail ?? getUserPreferences(), true);
  });
}

const rootElement = document.getElementById('root');

if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>,
  );

  // Dismiss pre-React fullscreen logo-fill boot splash cleanly
  const bootSplash = document.getElementById('ds-boot-splash');
  if (bootSplash) {
    const motionDisabled =
      initialPrefs.animationMode === 'none' ||
      initialPrefs.accessibility.reducedMotion;
    const delayMs = motionDisabled ? 0 : 620;
    window.setTimeout(() => {
      bootSplash.classList.add('is-leaving');
      window.setTimeout(() => bootSplash.remove(), motionDisabled ? 0 : 250);
    }, delayMs);
  }
}

if (
  typeof window !== 'undefined' &&
  'serviceWorker' in navigator &&
  import.meta.env.PROD
) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      // Service worker registration failed; app continues functioning normally.
    });
  });
}
