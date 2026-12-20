import { useState } from 'react';
import { Button } from './Button';
import { Icon } from './Icon';
import { Modal } from './Modal';

export type MessageViewItem = {
  id: string;
  title: string;
  subtitle?: string;
  type?: 'error' | 'warning' | 'success' | 'info';
  group?: string;
  details?: string;
};

const TYPE_ICON = {
  error: 'circle-x',
  warning: 'triangle-exclamation-point',
  success: 'circle-check',
  info: 'info',
} as const;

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
          <h3>
            {group}
            <span>{groupItems.length}</span>
          </h3>
          <ul>
            {groupItems.map((item) => {
              const type = item.type ?? 'info';
              return (
                <li key={item.id}>
                  <button type="button" className={`is-${type}`} onClick={() => setActive(item)}>
                    <Icon name={TYPE_ICON[type]} size={16} />
                    <span className="tsui-message-copy">
                      <strong>{item.title}</strong>
                      {item.subtitle ? <span>{item.subtitle}</span> : null}
                    </span>
                  </button>
                </li>
              );
            })}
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
