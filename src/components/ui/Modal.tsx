import {
  useEffect,
  useId,
  useRef,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { IconX } from './Icons';

export type ModalSize = 'sm' | 'md' | 'lg';
export type ModalVariant = 'modal' | 'drawer';

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  size?: ModalSize;
  variant?: ModalVariant;
  closeOnBackdrop?: boolean;
  closeLabel?: string;
  footer?: ReactNode;
  children: ReactNode;
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

export function Modal({
  open,
  onClose,
  title,
  description,
  size = 'md',
  variant = 'modal',
  closeOnBackdrop = true,
  closeLabel = 'Kapat',
  footer,
  children,
}: ModalProps) {
  const titleId = useId();
  const descId = useId();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open || typeof document === 'undefined') {
      return;
    }

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const dialogEl = dialogRef.current;
    if (dialogEl) {
      const firstFocusable =
        dialogEl.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
      (firstFocusable ?? dialogEl).focus();
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !dialogRef.current) {
        return;
      }

      const focusables = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      );
      if (focusables.length === 0) {
        event.preventDefault();
        dialogRef.current.focus();
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || active === dialogRef.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  const handleBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (closeOnBackdrop && event.target === event.currentTarget) {
      onClose();
    }
  };

  const panelClass =
    variant === 'drawer'
      ? 'ds-drawer'
      : ['ds-modal', size !== 'md' ? `ds-modal--${size}` : '']
          .filter(Boolean)
          .join(' ');

  return (
    <div
      className={[
        'ds-modal-backdrop',
        variant === 'drawer' ? 'ds-modal-backdrop--drawer' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      onClick={handleBackdropClick}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descId : undefined}
        tabIndex={-1}
        className={panelClass}
      >
        <div className="ds-modal-header">
          <div className="min-w-0">
            <h2 id={titleId} className="ds-modal-title">
              {title}
            </h2>
            {description ? (
              <p id={descId} className="ds-modal-desc">
                {description}
              </p>
            ) : null}
          </div>
          <button
            type="button"
            className="ds-btn ds-btn--ghost ds-btn--icon"
            onClick={onClose}
            aria-label={closeLabel}
          >
            <IconX size={18} />
          </button>
        </div>

        <div className="ds-modal-body">{children}</div>

        {footer ? <div className="ds-modal-footer">{footer}</div> : null}
      </div>
    </div>
  );
}
