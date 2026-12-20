import { useState } from 'react';
import { moveSelected, reorderByIndex } from '../lib/order';
import { Button } from './Button';

export type OrderListItem = {
  id: string;
  label: string;
};

export function OrderList({
  items,
  onChange,
}: {
  items: OrderListItem[];
  onChange: (items: OrderListItem[]) => void;
}) {
  const [selected, setSelected] = useState<string[]>([]);
  const [dragId, setDragId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setSelected((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  };

  return (
    <div className="tsui-orderlist">
      <div className="tsui-orderlist-controls">
        <Button size="sm" variant="secondary" onClick={() => onChange(moveSelected(items, selected, 'top'))}>Top</Button>
        <Button size="sm" variant="secondary" onClick={() => onChange(moveSelected(items, selected, 'up'))}>Up</Button>
        <Button size="sm" variant="secondary" onClick={() => onChange(moveSelected(items, selected, 'down'))}>Down</Button>
        <Button size="sm" variant="secondary" onClick={() => onChange(moveSelected(items, selected, 'bottom'))}>End</Button>
      </div>
      <ul className="tsui-orderlist-list">
        {items.map((item, index) => (
          <li
            key={item.id}
            draggable
            className={selected.includes(item.id) ? 'is-selected' : undefined}
            onDragStart={() => setDragId(item.id)}
            onDragOver={(event) => event.preventDefault()}
            onDrop={() => {
              if (!dragId) return;
              const from = items.findIndex((entry) => entry.id === dragId);
              onChange(reorderByIndex(items, from, index));
              setDragId(null);
            }}
          >
            <button type="button" onClick={() => toggle(item.id)}>
              <span className="tsui-orderlist-index">{index + 1}</span>
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
