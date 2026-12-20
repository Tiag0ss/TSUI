import type { ReactNode } from 'react';

export type Tab = {
  id: string;
  label: string;
  href?: string;
  disabled?: boolean;
};

export function Tabs({
  tabs,
  value,
  onChange,
}: {
  tabs: Tab[];
  value: string;
  onChange?: (id: string) => void;
}) {
  return (
    <div className="tsui-tabs" role="tablist">
      {tabs.map((tab) => {
        const active = tab.id === value;
        const className = `tsui-tab ${active ? 'is-active' : ''}`;
        if (tab.href && !tab.disabled) {
          return (
            <a key={tab.id} href={tab.href} className={className} role="tab" aria-selected={active}>
              {tab.label}
            </a>
          );
        }
        return (
          <button
            key={tab.id}
            type="button"
            className={className}
            role="tab"
            aria-selected={active}
            disabled={tab.disabled}
            onClick={() => onChange?.(tab.id)}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

export function TabPanel({
  value,
  active,
  children,
}: {
  value: string;
  active: string;
  children: ReactNode;
}) {
  if (value !== active) return null;
  return (
    <div role="tabpanel" className="tsui-tab-panel">
      {children}
    </div>
  );
}
