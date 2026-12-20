import type { ReactNode } from 'react';
import { Button } from './Button';
import { Modal } from './Modal';

export function ConfirmModal({
  open,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  alertLabel = 'OK',
  altConfirmLabel,
  danger = false,
  mode = 'confirm',
  onConfirm,
  onAltConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  message: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  alertLabel?: string;
  altConfirmLabel?: string;
  danger?: boolean;
  mode?: 'confirm' | 'alert';
  onConfirm?: () => void;
  onAltConfirm?: () => void;
  onCancel: () => void;
}) {
  const isConfirm = mode === 'confirm';
  return (
    <Modal
      open={open}
      title={title}
      onClose={onCancel}
      size="sm"
      footer={
        <>
          {isConfirm ? (
            <Button variant="ghost" onClick={onCancel}>
              {cancelLabel}
            </Button>
          ) : null}
          {isConfirm && altConfirmLabel && onAltConfirm ? (
            <Button variant="ghost" onClick={onAltConfirm}>
              {altConfirmLabel}
            </Button>
          ) : null}
          <Button
            variant={isConfirm && danger ? 'danger' : 'primary'}
            onClick={() => (isConfirm ? onConfirm?.() : onCancel())}
          >
            {isConfirm ? confirmLabel : alertLabel}
          </Button>
        </>
      }
    >
      <div>{message}</div>
    </Modal>
  );
}
