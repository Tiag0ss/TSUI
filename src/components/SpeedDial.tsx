import { useState, type ReactNode } from 'react';
import { Fab } from './Fab';
import { Icon } from './Icon';

export type SpeedDialAction = {
  id: string;
  label: string;
  icon?: ReactNode;
  onClick?: () => void;
};

export function SpeedDial({
  label = 'Actions',
  icon,
  actions,
  anchor = 'inline',
}: {
  label?: string;
  icon?: ReactNode;
  actions: SpeedDialAction[];
  anchor?: 'inline' | 'end';
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`tsui-speed-dial${open ? ' is-open' : ''}${anchor === 'end' ? ' tsui-speed-dial-end' : ''}`}>
      {open ? (
        <div className="tsui-speed-dial-actions">
          {actions.map((action) => (
            <button
              key={action.id}
              type="button"
              className="tsui-speed-dial-action"
              onClick={() => {
                action.onClick?.();
                setOpen(false);
              }}
            >
              <span className="tsui-speed-dial-label">{action.label}</span>
              <span className="tsui-speed-dial-icon">{action.icon ?? <Icon name="plus" size={16} />}</span>
            </button>
          ))}
        </div>
      ) : null}
      <Fab
        label={label}
        icon={open ? <Icon name="close" size={18} /> : (icon ?? <Icon name="plus" size={20} />)}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      />
    </div>
  );
}
