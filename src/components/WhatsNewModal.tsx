import { Button } from './Button';
import { Modal } from './Modal';

export type WhatsNewEntry = {
  version: string;
  date?: string;
  title?: string;
  items: string[];
};

export function WhatsNewModal({
  open,
  mode,
  currentVersion,
  entries,
  onClose,
  acknowledgeOnClose = false,
  acknowledging = false,
}: {
  open: boolean;
  mode: 'delta' | 'full';
  currentVersion: string;
  entries: WhatsNewEntry[];
  onClose: () => void;
  acknowledgeOnClose?: boolean;
  acknowledging?: boolean;
}) {
  return (
    <Modal
      open={open}
      title={mode === 'full' ? "What's new" : `What's new since your last visit`}
      onClose={onClose}
      size="md"
      footer={
        <Button onClick={onClose} loading={acknowledging}>
          {acknowledgeOnClose ? 'Got it' : 'Close'}
        </Button>
      }
    >
      <p className="tsui-hint">Current version {currentVersion}</p>
      {entries.map((entry) => (
        <section key={entry.version} style={{ marginTop: '0.9rem' }}>
          <h3 className="tsui-modal-title">
            {entry.version}
            {entry.title ? ` — ${entry.title}` : ''}
          </h3>
          {entry.date ? <p className="tsui-hint">{entry.date}</p> : null}
          <ul>
            {entry.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
    </Modal>
  );
}
