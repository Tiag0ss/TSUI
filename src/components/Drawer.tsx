import { useEffect, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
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
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <>
      <div className="tsui-overlay" onClick={onClose} />
      <aside className={`tsui-drawer tsui-drawer-${side} tsui-drawer-${size}`} role="dialog" aria-modal="true">
        <div className="tsui-modal-header">
          <div className="tsui-modal-title">{title}</div>
          <IconButton label={closeLabel} icon="×" onClick={onClose} />
        </div>
        <div className="tsui-modal-body" style={{ overflow: 'auto', flex: 1 }}>
          {children}
        </div>
      </aside>
    </>,
    document.body
  );
}
