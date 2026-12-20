import { useEffect, useId, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { FocusTrap } from './FocusTrap';
import { Icon } from './Icon';
import { IconButton } from './IconButton';

export type ModalSize = 'sm' | 'md' | 'lg' | 'xl';

export function Modal({
  open,
  title,
  children,
  footer,
  size = 'md',
  onClose,
  closeLabel = 'Close',
}: {
  open: boolean;
  title?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  size?: ModalSize;
  onClose: () => void;
  closeLabel?: string;
}) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panelRef.current?.querySelector<HTMLElement>('[data-autofocus], button, input, textarea, select')?.focus();
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div className="tsui-overlay tsui-overlay-center" onClick={onClose}>
      <div
        ref={panelRef}
        className={`tsui-modal tsui-modal-${size}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        tabIndex={-1}
        onClick={(event) => event.stopPropagation()}
      >
        <FocusTrap onEscape={onClose}>
          {title ? (
            <div className="tsui-modal-header">
              <h2 id={titleId} className="tsui-modal-title">
                {title}
              </h2>
              <IconButton label={closeLabel} icon={<Icon name="x" />} onClick={onClose} />
            </div>
          ) : null}
          <div className="tsui-modal-body">{children}</div>
          {footer ? <div className="tsui-modal-footer">{footer}</div> : null}
        </FocusTrap>
      </div>
    </div>,
    document.body
  );
}
