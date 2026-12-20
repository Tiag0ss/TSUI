import type { ReactNode } from 'react';
import { Icon } from './Icon';

export type NotificationItem = {
  id: string;
  title: string;
  text?: string;
  time?: string;
  read?: boolean;
  icon?: ReactNode;
};

export function NotificationList({
  items,
  onItemClick,
  emptyLabel = 'No notifications',
}: {
  items: NotificationItem[];
  onItemClick?: (item: NotificationItem) => void;
  emptyLabel?: string;
}) {
  if (items.length === 0) return <p className="tsui-notify-empty">{emptyLabel}</p>;
  return (
    <ul className="tsui-notify-list">
      {items.map((item) => (
        <li key={item.id} className={item.read ? 'is-read' : ''}>
          <button type="button" onClick={() => onItemClick?.(item)}>
            <span className="tsui-notify-icon">{item.icon ?? <Icon name="bell" />}</span>
            <span className="tsui-notify-body">
              <strong>{item.title}</strong>
              {item.text ? <span>{item.text}</span> : null}
            </span>
            {item.time ? <time>{item.time}</time> : null}
          </button>
        </li>
      ))}
    </ul>
  );
}
