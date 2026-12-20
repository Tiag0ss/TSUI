import type { ReactNode } from 'react';

export type BottomNavItem = {
  id: string;
  label: string;
  icon?: ReactNode;
};

export function BottomNavigation({
  items,
  value,
  onChange,
}: {
  items: BottomNavItem[];
  value: string;
  onChange: (id: string) => void;
}) {
  return (
    <nav className="tsui-bottom-nav" aria-label="Primary">
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          className={item.id === value ? 'is-active' : undefined}
          onClick={() => onChange(item.id)}
        >
          {item.icon}
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
  );
}
