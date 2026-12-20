import { useState, type ReactNode } from 'react';
import { Fab } from './Fab';

export type SpeedDialAction = {
  id: string;
  label: string;
  icon?: ReactNode;
  onClick?: () => void;
};

export function SpeedDial({
  label = 'Actions',
  icon = '+',
  actions,
}: {
  label?: string;
  icon?: ReactNode;
  actions: SpeedDialAction[];
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`tsui-speed-dial ${open ? 'is-open' : ''}`}>
      {open
        ? actions.map((action) => (
            <button
              key={action.id}
              type="button"
              className="tsui-speed-dial-action"
              onClick={() => {
                action.onClick?.();
                setOpen(false);
              }}
            >
              <span>{action.icon}</span>
              <span>{action.label}</span>
            </button>
          ))
        : null}
      <Fab label={label} icon={icon} onClick={() => setOpen((value) => !value)} />
    </div>
  );
}
