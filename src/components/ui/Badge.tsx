import type { HTMLAttributes, ReactNode } from 'react';

export type BadgeTone = 'neutral' | 'accent' | 'success' | 'warn' | 'danger';
export type BadgeSize = 'sm' | 'md';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  size?: BadgeSize;
  dot?: boolean;
  icon?: ReactNode;
  children: ReactNode;
}

export function Badge({
  tone = 'neutral',
  size = 'sm',
  dot = false,
  icon,
  className = '',
  children,
  ...rest
}: BadgeProps) {
  const classes = [
    'ds-badge',
    `ds-badge--${tone}`,
    size === 'md' ? 'ds-badge--md' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={classes} {...rest}>
      {dot ? <span className="ds-badge-dot" aria-hidden="true" /> : null}
      {icon ? (
        <span className="ds-btn-icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span>{children}</span>
    </span>
  );
}
