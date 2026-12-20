import type { ReactNode } from 'react';
import { PageTabs, type PageTab } from './PageTabs';

export function Tabs({
  tabs,
  value,
  onChange,
}: {
  tabs: PageTab[];
  value: string;
  onChange: (id: string) => void;
}) {
  return <PageTabs tabs={tabs} activeId={value} onChange={onChange} />;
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
