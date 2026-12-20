import type { ReactNode } from 'react';

export function PageStickyChrome({ children }: { children: ReactNode }) {
  return <div className="tsui-sticky-chrome">{children}</div>;
}

export function PageStickyActions({ children }: { children: ReactNode }) {
  return (
    <div className="tsui-sticky-actions" role="toolbar" aria-label="Page actions">
      {children}
    </div>
  );
}

export function PageLoadingSkeleton() {
  return (
    <div className="tsui-skeleton" aria-busy="true" aria-live="polite" aria-label="Loading">
      <div className="tsui-skeleton-block" style={{ height: '2.25rem', width: '40%' }} />
      <div className="tsui-skeleton-block" style={{ height: '2.75rem' }} />
      <div className="tsui-skeleton-block" style={{ height: '12rem' }} />
    </div>
  );
}
