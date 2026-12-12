import type { ReactNode } from 'react';
import { IconBookOpen } from './Icons';

export interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
  secondaryAction?: ReactNode;
  compact?: boolean;
  className?: string;
}

export function EmptyState({
  title,
  description,
  icon,
  action,
  secondaryAction,
  compact = false,
  className = '',
}: EmptyStateProps) {
  const classes = [
    'ds-empty',
    compact ? 'ds-empty--compact' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} role="status">
      <div className="ds-empty-icon" aria-hidden="true">
        {icon ?? <IconBookOpen size={22} />}
      </div>
      <h3 className="ds-empty-title">{title}</h3>
      {description ? <p className="ds-empty-desc">{description}</p> : null}
      {action || secondaryAction ? (
        <div className="ds-empty-actions">
          {action}
          {secondaryAction}
        </div>
      ) : null}
    </div>
  );
}
