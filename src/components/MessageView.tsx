import { useState } from 'react';
import { Button } from './Button';
import { Modal } from './Modal';

export type MessageViewItem = {
  id: string;
  title: string;
  subtitle?: string;
  type?: 'error' | 'warning' | 'success' | 'info';
  group?: string;
  details?: string;
};

export function MessageView({
  items,
  emptyLabel = 'No messages',
}: {
  items: MessageViewItem[];
  emptyLabel?: string;
}) {
  const [active, setActive] = useState<MessageViewItem | null>(null);
  if (items.length === 0) return <p className="tsui-message-empty">{emptyLabel}</p>;

  const groups = items.reduce<Record<string, MessageViewItem[]>>((acc, item) => {
    const key = item.group ?? 'Messages';
    acc[key] = acc[key] ? [...acc[key], item] : [item];
    return acc;
  }, {});

  return (
    <div className="tsui-message-view">
      {Object.entries(groups).map(([group, groupItems]) => (
        <section key={group}>
          <h3>{group}</h3>
          <ul>
            {groupItems.map((item) => (
              <li key={item.id}>
                <button type="button" className={`is-${item.type ?? 'info'}`} onClick={() => setActive(item)}>
                  <strong>{item.title}</strong>
                  {item.subtitle ? <span>{item.subtitle}</span> : null}
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <Modal
        open={Boolean(active)}
        title={active?.title}
        onClose={() => setActive(null)}
        footer={<Button onClick={() => setActive(null)}>Close</Button>}
      >
        {active?.details ?? active?.subtitle ?? 'No details'}
      </Modal>
    </div>
  );
}

export function MessageViewButton({
  count,
  onClick,
}: {
  count: number;
  onClick: () => void;
}) {
  return (
    <Button variant={count > 0 ? 'danger' : 'secondary'} onClick={onClick}>
      Messages ({count})
    </Button>
  );
}
