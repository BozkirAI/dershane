import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'soft'
  | 'ghost'
  | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  /** Disable subtle 0.96 press scale when motion would distract. */
  isStatic?: boolean;
  iconOnly?: boolean;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    type = 'button',
    variant = 'secondary',
    size = 'md',
    isLoading = false,
    isStatic = false,
    iconOnly = false,
    fullWidth = false,
    leftIcon,
    rightIcon,
    disabled,
    className = '',
    children,
    ...rest
  },
  ref,
) {
  const isDisabled = Boolean(disabled || isLoading);
  const classes = [
    'ds-btn',
    `ds-btn--${variant}`,
    size !== 'md' ? `ds-btn--${size}` : '',
    iconOnly ? 'ds-btn--icon' : '',
    fullWidth ? 'ds-btn--full' : '',
    isStatic ? 'ds-btn--static' : '',
    leftIcon && !iconOnly ? 'ds-btn--has-left-icon' : '',
    rightIcon && !iconOnly ? 'ds-btn--has-right-icon' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      aria-busy={isLoading || undefined}
      className={classes}
      {...rest}
    >
      {isLoading ? (
        <span className="ds-spinner" aria-hidden="true" />
      ) : leftIcon ? (
        <span className="ds-btn-icon" aria-hidden="true">
          {leftIcon}
        </span>
      ) : null}
      {children}
      {!isLoading && rightIcon ? (
        <span className="ds-btn-icon" aria-hidden="true">
          {rightIcon}
        </span>
      ) : null}
    </button>
  );
});
