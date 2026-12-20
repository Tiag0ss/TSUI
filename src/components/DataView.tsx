import { useMemo, useState, type ReactNode } from 'react';
import { paginate, pageCount } from '../lib/pagination';
import { EmptyState } from './EmptyState';
import { Pagination } from './Pagination';
import { ToggleButton, ToggleButtonGroup } from './ToggleButton';

export type DataViewLayout = 'list' | 'grid';

export function DataView<T extends { id: string }>({
  items,
  renderItem,
  layout,
  defaultLayout = 'list',
  onLayoutChange,
  pageSize = 6,
  sort,
  emptyTitle = 'No items',
  emptyMessage = 'There is nothing to show.',
}: {
  items: T[];
  renderItem: (item: T, layout: DataViewLayout) => ReactNode;
  layout?: DataViewLayout;
  defaultLayout?: DataViewLayout;
  onLayoutChange?: (layout: DataViewLayout) => void;
  pageSize?: number;
  sort?: (left: T, right: T) => number;
  emptyTitle?: string;
  emptyMessage?: string;
}) {
  const [internalLayout, setInternalLayout] = useState<DataViewLayout>(defaultLayout);
  const [page, setPage] = useState(1);
  const currentLayout = layout ?? internalLayout;
  const sorted = useMemo(() => (sort ? [...items].sort(sort) : items), [items, sort]);
  const pages = pageCount(sorted.length, pageSize);
  const current = Math.min(page, pages);
  const visible = paginate(sorted, current, pageSize);

  const setLayout = (next: DataViewLayout) => {
    if (layout == null) setInternalLayout(next);
    onLayoutChange?.(next);
  };

  return (
    <div className="tsui-dataview">
      <div className="tsui-dataview-header">
        <span className="tsui-hint">{sorted.length} items</span>
        <ToggleButtonGroup value={currentLayout} onChange={(value) => setLayout(value as DataViewLayout)}>
          <ToggleButton value="list">List</ToggleButton>
          <ToggleButton value="grid">Grid</ToggleButton>
        </ToggleButtonGroup>
      </div>
      {visible.length === 0 ? (
        <EmptyState title={emptyTitle} message={emptyMessage} />
      ) : (
        <div className={`tsui-dataview-content is-${currentLayout}`}>
          {visible.map((item) => (
            <div key={item.id} className="tsui-dataview-item">
              {renderItem(item, currentLayout)}
            </div>
          ))}
        </div>
      )}
      {pages > 1 ? <Pagination page={current} count={pages} onChange={setPage} /> : null}
    </div>
  );
}
