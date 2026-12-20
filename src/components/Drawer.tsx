import { useEffect, useId, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { FocusTrap } from './FocusTrap';
import { Icon } from './Icon';
import { IconButton } from './IconButton';

export function Drawer({
  open,
  title,
  side = 'right',
  size = 'md',
  children,
  onClose,
  closeLabel = 'Close',
}: {
  open: boolean;
  title?: ReactNode;
  side?: 'left' | 'right';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
  onClose: () => void;
  closeLabel?: string;
}) {
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <>
      <div className="tsui-overlay" onClick={onClose} />
      <aside
        className={`tsui-drawer tsui-drawer-${side} tsui-drawer-${size}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-label={title ? undefined : 'Drawer'}
      >
        <FocusTrap onEscape={onClose}>
          <div className="tsui-modal-header">
            <div id={titleId} className="tsui-modal-title">
              {title}
            </div>
            <IconButton label={closeLabel} icon={<Icon name="x" />} onClick={onClose} />
          </div>
          <div className="tsui-modal-body" style={{ overflow: 'auto', flex: 1 }}>
            {children}
          </div>
        </FocusTrap>
      </aside>
    </>,
    document.body,
  );
}
