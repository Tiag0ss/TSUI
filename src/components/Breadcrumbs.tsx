import type { ReactNode } from 'react';
import { Link } from './Link';

export type BreadcrumbItem = {
  id: string;
  label: ReactNode;
  href?: string;
  onClick?: () => void;
};

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav className="tsui-breadcrumbs" aria-label="Breadcrumb">
      <ol>
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={item.id}>
              {last ? (
                <span aria-current="page">{item.label}</span>
              ) : item.href ? (
                <Link href={item.href}>{item.label}</Link>
              ) : (
                <button type="button" onClick={item.onClick}>
                  {item.label}
                </button>
              )}
              {last ? null : <span className="tsui-breadcrumbs-sep">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
