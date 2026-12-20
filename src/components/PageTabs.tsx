export type PageTab = {
  id: string;
  label: string;
  href?: string;
  disabled?: boolean;
};

export function PageTabs({
  tabs,
  activeId,
  onChange,
}: {
  tabs: PageTab[];
  activeId: string;
  onChange?: (id: string) => void;
}) {
  return (
    <div className="tsui-tabs" role="tablist">
      {tabs.map((tab) => {
        const active = tab.id === activeId;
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
