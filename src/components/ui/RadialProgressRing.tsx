export type RadialProgressTone = 'accent' | 'success' | 'warn' | 'danger';

export interface RadialProgressRingProps {
  /** Progress value between 0 and 100. */
  value: number;
  size?: number;
  strokeWidth?: number;
  tone?: RadialProgressTone;
  showLabel?: boolean;
  label?: string;
  ariaLabel?: string;
  className?: string;
}

export function RadialProgressRing({
  value,
  size = 48,
  strokeWidth = 4,
  tone = 'accent',
  showLabel = true,
  label,
  ariaLabel,
  className = '',
}: RadialProgressRingProps) {
  const clamped = Number.isFinite(value)
    ? Math.min(100, Math.max(0, Math.round(value)))
    : 0;
  const radius = Math.max(4, (size - strokeWidth) / 2);
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - clamped / 100);

  const classes = [
    'ds-radial',
    tone !== 'accent' ? `ds-radial--${tone}` : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={classes}
      style={{ width: size, height: size }}
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={ariaLabel ?? `İlerleme yüzde ${clamped}`}
    >
      <svg
        className="ds-radial-svg"
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        aria-hidden="true"
      >
        <circle
          className="ds-radial-track"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
        />
        <circle
          className="ds-radial-arc"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      {showLabel ? (
        <span className="ds-radial-label" aria-hidden="true">
          {label ?? `%${clamped}`}
        </span>
      ) : null}
    </div>
  );
}
