import type { KeyboardEvent, ReactNode } from 'react';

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
  const enabled = tabs.filter((tab) => !tab.disabled);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const rtl = getComputedStyle(event.currentTarget).direction === 'rtl';
    const delta = event.key === 'Home' || event.key === 'End' ? 0 : event.key === (rtl ? 'ArrowLeft' : 'ArrowRight') ? 1 : -1;
    const index = enabled.findIndex((tab) => tab.id === value);
    const nextIndex = event.key === 'Home' ? 0 : event.key === 'End' ? enabled.length - 1 : (index + delta + enabled.length) % enabled.length;
    const next = enabled[nextIndex];
    if (!next) return;
    onChange?.(next.id);
    event.currentTarget.querySelector<HTMLElement>(`[data-tab="${CSS.escape(next.id)}"]`)?.focus();
  };

  return (
    <div className="tsui-tabs" role="tablist" onKeyDown={onKeyDown}>
      {tabs.map((tab) => {
        const active = tab.id === value;
        const className = `tsui-tab ${active ? 'is-active' : ''}`;
        if (tab.href && !tab.disabled) {
          return (
            <a key={tab.id} href={tab.href} className={className} role="tab" aria-selected={active} data-tab={tab.id} tabIndex={active ? 0 : -1}>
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
            data-tab={tab.id}
            tabIndex={active ? 0 : -1}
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
