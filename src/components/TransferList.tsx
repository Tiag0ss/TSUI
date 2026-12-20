import { Button } from './Button';
import { List, ListItemButton } from './List';

export function TransferList({
  left,
  right,
  leftTitle = 'Available',
  rightTitle = 'Selected',
  onChange,
}: {
  left: Array<{ id: string; label: string }>;
  right: Array<{ id: string; label: string }>;
  leftTitle?: string;
  rightTitle?: string;
  onChange: (next: { left: Array<{ id: string; label: string }>; right: Array<{ id: string; label: string }> }) => void;
}) {
  const move = (from: 'left' | 'right', id: string) => {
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

  return (
    <div className="tsui-transfer">
      <div>
        <div className="tsui-transfer-title">{leftTitle}</div>
        <List>
          {left.map((item) => (
            <ListItemButton key={item.id} onClick={() => move('left', item.id)}>
              {item.label}
            </ListItemButton>
          ))}
        </List>
        <Button size="sm" variant="secondary" onClick={() => onChange({ left: [], right: [...right, ...left] })}>
          Move all
        </Button>
      </div>
      <div>
        <div className="tsui-transfer-title">{rightTitle}</div>
        <List>
          {right.map((item) => (
            <ListItemButton key={item.id} onClick={() => move('right', item.id)}>
              {item.label}
            </ListItemButton>
          ))}
        </List>
        <Button size="sm" variant="secondary" onClick={() => onChange({ left: [...left, ...right], right: [] })}>
          Remove all
        </Button>
      </div>
    </div>
  );
}
