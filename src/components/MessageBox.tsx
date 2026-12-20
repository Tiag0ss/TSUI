import { createRoot } from 'react-dom/client';
import type { ReactNode } from 'react';
import { Button } from './Button';
import { Modal } from './Modal';

export type MessageBoxType = 'confirm' | 'information' | 'warning' | 'error' | 'success';
export type MessageBoxAction = 'ok' | 'cancel' | 'yes' | 'no';

export function MessageBox({
  open,
  type = 'information',
  title,
  message,
  confirmLabel = 'OK',
  cancelLabel = 'Cancel',
  onAction,
}: {
  open: boolean;
  type?: MessageBoxType;
  title: string;
  message: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  onAction: (action: MessageBoxAction) => void;
}) {
  const confirm = type === 'confirm';
  return (
    <Modal
      open={open}
      title={title}
      onClose={() => onAction(confirm ? 'cancel' : 'ok')}
      size="sm"
      footer={
        <>
          {confirm ? (
            <Button variant="ghost" onClick={() => onAction('cancel')}>
              {cancelLabel}
            </Button>
          ) : null}
          <Button variant={type === 'error' ? 'danger' : 'primary'} onClick={() => onAction(confirm ? 'yes' : 'ok')}>
            {confirmLabel}
          </Button>
        </>
      }
    >
      <div className={`tsui-messagebox tsui-messagebox-${type}`}>{message}</div>
    </Modal>
  );
}

export function showMessageBox(options: {
  type?: MessageBoxType;
  title: string;
  message: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
}): Promise<MessageBoxAction> {
  return new Promise((resolve) => {
    if (typeof document === 'undefined') {
      resolve('cancel');
      return;
    }
    const host = document.createElement('div');
    document.body.appendChild(host);
    const root = createRoot(host);
    const close = (action: MessageBoxAction) => {
      root.unmount();
      host.remove();
      resolve(action);
    };
    root.render(<MessageBox open type={options.type} title={options.title} message={options.message} confirmLabel={options.confirmLabel} cancelLabel={options.cancelLabel} onAction={close} />);
  });
}
