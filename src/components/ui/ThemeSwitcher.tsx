import { useEffect, useId, useRef, useState } from 'react';
import {
  DARK_THEMES,
  LIGHT_THEMES,
  THEMES,
  applyThemeToDocument,
  getThemeById,
  readStoredThemeId,
  type ThemeDefinition,
  type ThemeId,
} from '../../data/themes';
import { IconCheck, IconChevronDown, IconX } from './Icons';

export type ThemeSwitcherVariant = 'popover' | 'inline' | 'pills';

export interface ThemeSwitcherProps {
  value?: ThemeId;
  onChange?: (themeId: ThemeId) => void;
  /** Render mode: popover (default), inline 15-theme grid, or compact landing pills. */
  variant?: ThemeSwitcherVariant;
  /** Alias for variant="inline" (backwards-compatible). */
  inline?: boolean;
  /** Compact trigger label for tight topbars. */
  compact?: boolean;
  /** Automatically apply theme to documentElement when selected (default: true). */
  autoApply?: boolean;
  className?: string;
}

function SwatchPreview({ swatches }: { swatches: ThemeDefinition['swatches'] }) {
  return (
    <span className="ds-theme-swatches" aria-hidden="true">
      {swatches.map((color, idx) => (
        <span
          key={idx}
          className="ds-theme-swatch"
          style={{ backgroundColor: color }}
        />
      ))}
    </span>
  );
}

export function ThemeSwitcher({
  value,
  onChange,
  variant,
  inline = false,
  compact = false,
  autoApply = true,
  className = '',
}: ThemeSwitcherProps) {
  const mode: ThemeSwitcherVariant = variant ?? (inline ? 'inline' : 'popover');
  const popoverId = useId();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const [internalTheme, setInternalTheme] = useState<ThemeId>(() =>
    value ?? readStoredThemeId(),
  );
  const [open, setOpen] = useState(false);

  const activeThemeId: ThemeId = value ?? internalTheme;
  const activeTheme = getThemeById(activeThemeId);

  useEffect(() => {
    if (!open || mode !== 'popover' || typeof document === 'undefined') {
      return;
    }

    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        event.target instanceof Node &&
        !containerRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, mode]);

  const handleSelect = (themeId: ThemeId) => {
    if (value === undefined) {
      setInternalTheme(themeId);
    }
    if (autoApply) {
      applyThemeToDocument(themeId);
    }
    onChange?.(themeId);
  };

  const renderGroup = (title: string, items: readonly ThemeDefinition[]) => (
    <div className="ds-theme-group">
      <div className="ds-theme-group-title">{title}</div>
      <div className="ds-theme-grid">
        {items.map((theme) => {
          const isSelected = theme.id === activeTheme.id;
          return (
            <button
              key={theme.id}
              type="button"
              className="ds-theme-option"
              aria-pressed={isSelected}
              onClick={() => handleSelect(theme.id)}
            >
              <div className="ds-theme-option-top">
                <span className="ds-theme-option-name">{theme.name}</span>
                <span className="ds-theme-option-meta">
                  <SwatchPreview swatches={theme.swatches} />
                  {isSelected ? (
                    <span className="ds-theme-check" aria-hidden="true">
                      <IconCheck size={15} />
                    </span>
                  ) : null}
                </span>
              </div>
              {mode === 'inline' ? (
                <span className="ds-theme-option-desc">{theme.description}</span>
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );

  if (mode === 'pills') {
    return (
      <div
        className={['ds-theme-pills', className].filter(Boolean).join(' ')}
        role="group"
        aria-label="Hızlı tema seçimi"
      >
        {THEMES.map((theme) => {
          const isSelected = theme.id === activeTheme.id;
          return (
            <button
              key={theme.id}
              type="button"
              className="ds-theme-pill"
              aria-pressed={isSelected}
              onClick={() => handleSelect(theme.id)}
            >
              <span
                className="ds-theme-swatch"
                style={{ backgroundColor: theme.swatches[0] }}
                aria-hidden="true"
              />
              <span
                className="ds-theme-swatch"
                style={{ backgroundColor: theme.swatches[3] }}
                aria-hidden="true"
              />
              <span>{theme.name}</span>
            </button>
          );
        })}
      </div>
    );
  }

  if (mode === 'inline') {
    return (
      <div
        className={['ds-theme-inline', className].filter(Boolean).join(' ')}
        role="region"
        aria-label="Tema seçimi"
      >
        {renderGroup(`Açık kâğıt temaları (${LIGHT_THEMES.length})`, LIGHT_THEMES)}
        {renderGroup(`Koyu gece temaları (${DARK_THEMES.length})`, DARK_THEMES)}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={['ds-theme-switcher', className].filter(Boolean).join(' ')}
    >
      <button
        ref={triggerRef}
        type="button"
        className="ds-theme-trigger"
        aria-expanded={open}
        aria-controls={popoverId}
        aria-haspopup="dialog"
        aria-label={`Tema değiştir: ${activeTheme.name}`}
        onClick={() => setOpen((prev) => !prev)}
      >
        <SwatchPreview swatches={activeTheme.swatches} />
        <span>{compact ? 'Tema' : activeTheme.name}</span>
        <IconChevronDown size={14} />
      </button>

      {open ? (
        <div
          id={popoverId}
          role="dialog"
          aria-label={`${THEMES.length} çalışma teması seçici`}
          className="ds-theme-popover"
        >
          <div className="ds-theme-popover-header">
            <span className="ds-label">Çalışma temaları ({THEMES.length})</span>
            <button
              type="button"
              className="ds-btn ds-btn--ghost ds-btn--sm"
              aria-label="Tema seçiciyi kapat"
              onClick={() => {
                setOpen(false);
                triggerRef.current?.focus();
              }}
            >
              <IconX size={15} />
              <span>Kapat</span>
            </button>
          </div>
          {renderGroup(`Açık kâğıt (${LIGHT_THEMES.length})`, LIGHT_THEMES)}
          {renderGroup(`Koyu gece (${DARK_THEMES.length})`, DARK_THEMES)}
        </div>
      ) : null}
    </div>
  );
}
