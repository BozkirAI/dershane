export type AnimatedBadgeScene =
  | 'focus-lamp'
  | 'pomodoro-sand'
  | 'book-pages'
  | 'atom-orbit'
  | 'streak-flame'
  | 'trophy-spark';

export type AnimatedBadgeSize = 'sm' | 'md' | 'lg';

export interface AnimatedBadgeProps {
  scene: AnimatedBadgeScene;
  size?: AnimatedBadgeSize;
  label?: string;
  paused?: boolean;
  /** Set false when the icon itself conveys standalone meaning without visible label. */
  decorative?: boolean;
  ariaLabel?: string;
  className?: string;
}

const DEFAULT_ARIA_LABELS: Record<AnimatedBadgeScene, string> = {
  'focus-lamp': 'Çalışma masası lambası',
  'pomodoro-sand': 'Pomodoro kum saati',
  'book-pages': 'Açık çalışma defteri',
  'atom-orbit': 'Atom yörünge modeli',
  'streak-flame': 'Günlük çalışma serisi',
  'trophy-spark': 'Başarı rozeti',
};

function renderSceneSvg(scene: AnimatedBadgeScene) {
  switch (scene) {
    case 'focus-lamp':
      return (
        <>
          <polygon
            className="ds-anim-lamp-beam"
            points="16,22 34,22 40,42 10,42"
            fill="currentColor"
            opacity="0.24"
          />
          <path
            d="M15 22h18l-3.5-8h-11L15 22Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M24 14V8M16 40h16"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <circle cx="24" cy="24" r="2.2" fill="currentColor" />
        </>
      );

    case 'pomodoro-sand':
      return (
        <>
          <path
            d="M14 8h20M14 40h20M17 8v6c0 4 7 7 7 10s-7 6-7 10v6M31 8v6c0 4-7 7-7 10s7 6 7 10v6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M19 37h10l-5-6-5 6Z"
            fill="currentColor"
            opacity="0.3"
          />
          <circle
            className="ds-anim-sand-drop"
            cx="24"
            cy="26"
            r="1.8"
            fill="currentColor"
          />
        </>
      );

    case 'book-pages':
      return (
        <>
          <path
            d="M8 14c5 0 11 1.5 16 4 5-2.5 11-4 16-4v22c-5 0-11 1.5-16 4-5-2.5-11-4-16-4V14Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M24 18v22"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            className="ds-anim-page-leaf"
            d="M24 18c4-2 9-3.2 13-3.5v18.5c-4 .4-9 1.6-13 3.5"
            fill="currentColor"
            opacity="0.22"
          />
        </>
      );

    case 'atom-orbit':
      return (
        <>
          <ellipse
            cx="24"
            cy="24"
            rx="16"
            ry="6.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            opacity="0.55"
            transform="rotate(-28 24 24)"
          />
          <ellipse
            cx="24"
            cy="24"
            rx="16"
            ry="6.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            opacity="0.55"
            transform="rotate(28 24 24)"
          />
          <circle cx="24" cy="24" r="3.5" fill="currentColor" />
          <g className="ds-anim-electron">
            <circle cx="38" cy="24" r="2.4" fill="currentColor" />
          </g>
        </>
      );

    case 'streak-flame':
      return (
        <>
          <path
            className="ds-anim-ember"
            d="M24 9c4.5 5.2 9 9.8 9 16.2A9 9 0 0 1 15 25.2c0-4 2.2-7.5 4.8-10.4.3 2.3 1.4 3.7 3 4.2-.6-3.4.2-6.8 1.2-10Z"
            fill="currentColor"
            opacity="0.24"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M24 22c2 2.2 3.5 4.1 3.5 6.3a3.5 3.5 0 1 1-7 0c0-2.2 1.5-4.1 3.5-6.3Z"
            fill="currentColor"
          />
        </>
      );

    case 'trophy-spark':
      return (
        <>
          <path
            d="M15 11h18v7a9 9 0 0 1-18 0v-7Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M15 14h-4a3 3 0 0 0 3 5h1M33 14h4a3 3 0 0 1-3 5h-1M24 27v8M18 35h12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="ds-anim-gleam"
            d="M35 8v4M33 10h4"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </>
      );
  }
}

export function AnimatedBadge({
  scene,
  size = 'md',
  label,
  paused = false,
  decorative = true,
  ariaLabel,
  className = '',
}: AnimatedBadgeProps) {
  const classes = [
    'ds-anim-badge',
    `ds-anim-badge--${size}`,
    paused ? 'is-paused' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const isHidden = decorative && !ariaLabel;

  return (
    <span className={classes}>
      <svg
        viewBox="0 0 48 48"
        className="ds-anim-svg"
        aria-hidden={isHidden || undefined}
        role={isHidden ? undefined : 'img'}
        aria-label={isHidden ? undefined : (ariaLabel ?? DEFAULT_ARIA_LABELS[scene])}
      >
        {renderSceneSvg(scene)}
      </svg>
      {label ? <span className="ds-anim-label">{label}</span> : null}
    </span>
  );
}
