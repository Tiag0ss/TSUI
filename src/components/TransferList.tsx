import { useState } from 'react';
import { Button } from './Button';
import { List, ListItemButton } from './List';

type TransferItem = { id: string; label: string };
type Side = 'left' | 'right';

export function TransferList({
  left,
  right,
  leftTitle = 'Available',
  rightTitle = 'Selected',
  onChange,
}: {
  left: TransferItem[];
  right: TransferItem[];
  leftTitle?: string;
  rightTitle?: string;
  onChange: (next: { left: TransferItem[]; right: TransferItem[] }) => void;
}) {
  const [drag, setDrag] = useState<{ from: Side; id: string } | null>(null);
  const [over, setOver] = useState<Side | null>(null);

  const move = (from: Side, id: string) => {
    if (from === 'left') {
      const item = left.find((entry) => entry.id === id);
      if (!item) return;
      onChange({ left: left.filter((entry) => entry.id !== id), right: [...right, item] });
    } else {
      const item = right.find((entry) => entry.id === id);
      if (!item) return;
      onChange({ left: [...left, item], right: right.filter((entry) => entry.id !== id) });
    }
  };

  const dropOn = (to: Side) => {
    if (drag && drag.from !== to) move(drag.from, drag.id);
    setDrag(null);
    setOver(null);
  };

  const renderList = (side: Side, items: TransferItem[], title: string) => (
    <div
      className={`tsui-transfer-pane${over === side ? ' is-over' : ''}`}
      onDragOver={(event) => {
        event.preventDefault();
        setOver(side);
      }}
      onDragLeave={() => setOver((current) => (current === side ? null : current))}
      onDrop={(event) => {
        event.preventDefault();
        dropOn(side);
      }}
    >
      <div className="tsui-transfer-title">{title}</div>
      <List>
        {items.map((item) => (
          <ListItemButton
            key={item.id}
            draggable
            onDragStart={(event) => {
              event.dataTransfer.setData('text/plain', item.id);
              event.dataTransfer.effectAllowed = 'move';
              setDrag({ from: side, id: item.id });
            }}
            onDragEnd={() => {
              setDrag(null);
              setOver(null);
            }}
            onClick={() => move(side, item.id)}
          >
            {item.label}
          </ListItemButton>
        ))}
      </List>
      <Button
        size="sm"
        variant="secondary"
        onClick={() =>
          side === 'left'
            ? onChange({ left: [], right: [...right, ...left] })
            : onChange({ left: [...left, ...right], right: [] })
        }
      >
        {side === 'left' ? 'Move all' : 'Remove all'}
      </Button>
    </div>
  );

  return (
    <div className="tsui-transfer">
      {renderList('left', left, leftTitle)}
      {renderList('right', right, rightTitle)}
    </div>
  );
}
