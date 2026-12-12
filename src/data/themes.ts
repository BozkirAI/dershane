export type ThemeId =
  | 'saf-beyaz'
  | 'kagit-krem'
  | 'ada-cayi'
  | 'gun-isigi'
  | 'lavanta-sis'
  | 'kum-tasi'
  | 'gok-mavi'
  | 'sepya-kitap'
  | 'saf-siyah'
  | 'gece-murekkep'
  | 'orman-gece'
  | 'nordik-buz'
  | 'komur-mat'
  | 'gul-gece'
  | 'kahve-espressso'
  | 'okyanus-derin'
  | 'yuksek-kontrast';

export type ThemeGroup = 'acik' | 'koyu';

export interface ThemeDefinition {
  id: ThemeId;
  name: string;
  group: ThemeGroup;
  description: string;
  /** [bg, surface, text, accent] */
  swatches: readonly [string, string, string, string];
  colorScheme: 'light' | 'dark';
}

export const DEFAULT_THEME_ID: ThemeId = 'kagit-krem';
export const THEME_STORAGE_KEY = 'dershane_theme_id_v1';

export const THEMES: readonly ThemeDefinition[] = [
  // Açık / Kâğıt Temaları (8) — Architectural ink-on-paper harmony
  {
    id: 'saf-beyaz',
    name: 'Saf Beyaz',
    group: 'acik',
    description: 'BozkırEdu klasik monokrom saf beyaz zemin ve keskin siyah mürekkep.',
    swatches: ['#ffffff', '#f5f5f5', '#000000', '#000000'],
    colorScheme: 'light',
  },
  {
    id: 'kagit-krem',
    name: 'Sıcak Kâğıt',
    group: 'acik',
    description: 'Göz yormayan sıcak krem defter kâğıdı ve keskin kömür mürekkebi.',
    swatches: ['#f7f4ec', '#fdfcf8', '#171411', '#171411'],
    colorScheme: 'light',
  },
  {
    id: 'ada-cayi',
    name: 'Adaçayı Defter',
    group: 'acik',
    description: 'Uzun okumalar için pastel adaçayı zemini ve koyu orman mürekkebi.',
    swatches: ['#eef3ee', '#f8fbf8', '#18261c', '#1b2e21'],
    colorScheme: 'light',
  },
  {
    id: 'gun-isigi',
    name: 'Sade Gün Işığı',
    group: 'acik',
    description: 'Teknik çizim kâğıdı yüzeyi ve net grafit-lacivert kontrastı.',
    swatches: ['#f2f5f8', '#fafcfe', '#131c26', '#1c2b3c'],
    colorScheme: 'light',
  },
  {
    id: 'lavanta-sis',
    name: 'Yumuşak Sis',
    group: 'acik',
    description: 'Düşük doygunluklu taş-sis çalışma yüzeyi ve koyu mürdüm mürekkebi.',
    swatches: ['#f3f2f6', '#fbfafd', '#211c2b', '#272136'],
    colorScheme: 'light',
  },
  {
    id: 'kum-tasi',
    name: 'Kum Taşı',
    group: 'acik',
    description: 'Sıcak yulaf-latte yüzeyi ve koyu espresso mürekkebiyle rahat okuma.',
    swatches: ['#f5eee6', '#fcf8f3', '#291e16', '#362519'],
    colorScheme: 'light',
  },
  {
    id: 'gok-mavi',
    name: 'Durgun Gökyüzü',
    group: 'acik',
    description: 'Parlamasız buz mavisi çalışma sayfası ve keskin lacivert mürekkebi.',
    swatches: ['#edf4fa', '#f8fbfe', '#142230', '#142b42'],
    colorScheme: 'light',
  },
  {
    id: 'sepya-kitap',
    name: 'Sepya Kitap',
    group: 'acik',
    description: 'E-mürekkep esintili sıcak sepya kitap sayfası ve koyu kahve mürekkebi.',
    swatches: ['#efe6d5', '#f8f2e6', '#2b2015', '#312316'],
    colorScheme: 'light',
  },

  // Koyu / Gece Temaları (9) — Luminous ink-on-slate & OLED monochrome harmony
  {
    id: 'saf-siyah',
    name: 'Saf Siyah (OLED)',
    group: 'koyu',
    description: 'BozkırEdu klasik OLED tam siyah zemin ve yüksek kontrastlı saf beyaz metin.',
    swatches: ['#000000', '#141414', '#ffffff', '#ffffff'],
    colorScheme: 'dark',
  },
  {
    id: 'gece-murekkep',
    name: 'Gece Mürekkebi',
    group: 'koyu',
    description: 'Derin grafit-lacivert gece zemini ve soğuk kırık beyaz mürekkep kontrastı.',
    swatches: ['#0b0f17', '#121926', '#f1f5fb', '#e8f0fc'],
    colorScheme: 'dark',
  },
  {
    id: 'orman-gece',
    name: 'Kuzey Ormanı',
    group: 'koyu',
    description: 'Sınıf kara tahtasından esinlenen mat zeytin-çam zemini ve adaçayı vurgusu.',
    swatches: ['#1d2420', '#252e29', '#edf5ee', '#a8d5b0'],
    colorScheme: 'dark',
  },
  {
    id: 'nordik-buz',
    name: 'Nordik Gece',
    group: 'koyu',
    description: 'Arktik mavi-arduvaz gece zemini, buz mavisi vurgu ve net kontrast.',
    swatches: ['#111821', '#18222e', '#eef4fa', '#8ecae6'],
    colorScheme: 'dark',
  },
  {
    id: 'komur-mat',
    name: 'Mat Kömür',
    group: 'koyu',
    description: 'Saf siyah parlaması olmadan sıcak kömür zemini ve fildişi kontrastı.',
    swatches: ['#141414', '#1d1c1b', '#f2efe9', '#ece7df'],
    colorScheme: 'dark',
  },
  {
    id: 'gul-gece',
    name: 'Gül Kurusu Gece',
    group: 'koyu',
    description: 'Mat mürdüm-arduvaz gece zemini ve yumuşak pudra gül kontrastı.',
    swatches: ['#191622', '#221e2e', '#f1ecf8', '#e8b4be'],
    colorScheme: 'dark',
  },
  {
    id: 'kahve-espressso',
    name: 'Espresso Çalışma',
    group: 'koyu',
    description: 'Mavi ışığı azaltan koyu abanoz zemini ve sıcak kehribar vurgusu.',
    swatches: ['#14100c', '#1e1812', '#faf0e1', '#f0b865'],
    colorScheme: 'dark',
  },
  {
    id: 'okyanus-derin',
    name: 'Derin Okyanus',
    group: 'koyu',
    description: 'Laboratuvar koyu antrasit yüzeyi ve canlı nane-yeşil kontrastı.',
    swatches: ['#070c09', '#0e1712', '#e6faee', '#6ee7a8'],
    colorScheme: 'dark',
  },
  {
    id: 'yuksek-kontrast',
    name: 'Yüksek Kontrast Odak',
    group: 'koyu',
    description: 'WCAG AAA erişilebilirlik odaklı koyu tema ve belirgin sarı-camgöbeği odak halkaları.',
    swatches: ['#0b0d12', '#12161f', '#f7f9fc', '#ffd84d'],
    colorScheme: 'dark',
  },
] as const;

export const LIGHT_THEMES: readonly ThemeDefinition[] = THEMES.filter(
  (theme) => theme.group === 'acik',
);

export const DARK_THEMES: readonly ThemeDefinition[] = THEMES.filter(
  (theme) => theme.group === 'koyu',
);

const THEME_MAP = new Map<ThemeId, ThemeDefinition>(
  THEMES.map((theme) => [theme.id, theme]),
);

const THEME_ALIASES: Record<string, ThemeId> = {
  'kahve-espresso': 'kahve-espressso',
};

export function isThemeId(value: unknown): value is ThemeId {
  return typeof value === 'string' && THEME_MAP.has(value as ThemeId);
}

export function resolveThemeId(value?: string | null): ThemeId {
  if (!value) {
    return DEFAULT_THEME_ID;
  }
  const normalized = value.trim().toLowerCase();
  if (isThemeId(normalized)) {
    return normalized;
  }
  const alias = THEME_ALIASES[normalized];
  if (alias) {
    return alias;
  }
  return DEFAULT_THEME_ID;
}

export function getThemeById(themeId?: string | null): ThemeDefinition {
  const resolved = resolveThemeId(themeId);
  return THEME_MAP.get(resolved) ?? THEMES[0];
}

export function readStoredThemeId(): ThemeId {
  if (typeof window === 'undefined') {
    return DEFAULT_THEME_ID;
  }
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored) {
      return resolveThemeId(stored);
    }
  } catch {
    // Ignore restricted storage environments.
  }

  try {
    if (window.matchMedia?.('(prefers-contrast: more)').matches) {
      return 'yuksek-kontrast';
    }
    if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
      return 'gece-murekkep';
    }
  } catch {
    // Ignore matchMedia unavailability in headless test environments.
  }

  return DEFAULT_THEME_ID;
}

export interface ApplyThemeOptions {
  /** Save selected theme to localStorage (default: true). */
  persist?: boolean;
  /** Suppress CSS color transitions during the theme swap so it never smears (default: true). */
  suppressTransitions?: boolean;
}

export function applyThemeToDocument(
  themeId: string,
  options: ApplyThemeOptions = {},
): ThemeId {
  const resolvedId = resolveThemeId(themeId);
  const theme = getThemeById(resolvedId);
  const { persist = true, suppressTransitions = true } = options;

  if (typeof document !== 'undefined' && document.documentElement) {
    const root = document.documentElement;

    if (suppressTransitions) {
      root.setAttribute('data-theme-switching', 'true');
    }

    root.setAttribute('data-theme', resolvedId);
    root.setAttribute('data-color-scheme', theme.colorScheme);
    root.style.colorScheme = theme.colorScheme;

    let metaThemeColor = document.querySelector<HTMLMetaElement>(
      'meta[name="theme-color"]',
    );
    if (!metaThemeColor && document.head) {
      metaThemeColor = document.createElement('meta');
      metaThemeColor.setAttribute('name', 'theme-color');
      document.head.appendChild(metaThemeColor);
    }
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', theme.swatches[0]);
    }

    if (suppressTransitions) {
      // Force style flush then restore transitions on the next animation frame.
      void root.offsetWidth;
      const clear = () => {
        root.removeAttribute('data-theme-switching');
      };
      if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(clear);
        });
      } else {
        clear();
      }
    }
  }

  if (persist && typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, resolvedId);
    } catch {
      // Storage unavailable or full; theme still applied in DOM.
    }
  }

  return resolvedId;
}

export type AnimationMode = 'animated' | 'none';
export type ReadingScale = 'sm' | 'md' | 'lg';

export function applyMotionModeToDocument(mode: AnimationMode): void {
  if (typeof document === 'undefined' || !document.documentElement) {
    return;
  }
  const root = document.documentElement;
  if (mode === 'none') {
    root.setAttribute('data-motion', 'none');
    root.setAttribute('data-reduced-motion', 'true');
    root.setAttribute('data-animations', 'off');
  } else {
    root.removeAttribute('data-motion');
    root.removeAttribute('data-reduced-motion');
    root.removeAttribute('data-animations');
  }
}

export function applyReadingScaleToDocument(scale: ReadingScale): void {
  if (typeof document === 'undefined' || !document.documentElement) {
    return;
  }
  document.documentElement.setAttribute('data-reading-scale', scale);
}
