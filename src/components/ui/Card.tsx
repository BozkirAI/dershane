import type { HTMLAttributes, ReactNode } from 'react';

export type CardVariant = 'default' | 'elevated' | 'flat' | 'tinted' | 'interactive';
export type CardPadding = 'none' | 'sm' | 'md' | 'lg';
export type CardElement = 'div' | 'section' | 'article' | 'aside';

export interface CardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  as?: CardElement;
  variant?: CardVariant;
  padding?: CardPadding;
  title?: ReactNode;
  subtitle?: ReactNode;
  actions?: ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
  children?: ReactNode;
}

export function Card({
  as = 'div',
  variant = 'default',
  padding = 'md',
  title,
  subtitle,
  actions,
  header,
  footer,
  className = '',
  children,
  ...rest
}: CardProps) {
  const Component = as;
  const classes = [
    'ds-card',
    variant !== 'default' ? `ds-card--${variant}` : '',
    `ds-card--pad-${padding}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const hasHeader = Boolean(header || title || subtitle || actions);

  return (
    <Component className={classes} {...rest}>
      {hasHeader ? (
        <div className="ds-card-header">
          {header ?? (
            <>
              <div className="ds-card-heading">
                {title ? <h3 className="ds-card-title">{title}</h3> : null}
                {subtitle ? <p className="ds-card-subtitle">{subtitle}</p> : null}
              </div>
              {actions ? <div className="cluster-sm">{actions}</div> : null}
            </>
          )}
        </div>
      ) : null}

      {children !== undefined && children !== null ? (
        <div className="ds-card-body">{children}</div>
      ) : null}

      {footer ? <div className="ds-card-footer">{footer}</div> : null}
    </Component>
  );
}
