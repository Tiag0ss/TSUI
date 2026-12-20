import { paginationRange } from '../lib/pagination';

export type PaginationLabels = {
  nav?: string;
  previous?: string;
  next?: string;
};

export function Pagination({
  page,
  count,
  onChange,
  labels,
}: {
  page: number;
  count: number;
  onChange: (page: number) => void;
  labels?: PaginationLabels;
}) {
  const items = paginationRange(page, count);
  return (
    <nav className="tsui-pagination" aria-label={labels?.nav ?? 'Pagination'}>
      <button type="button" disabled={page <= 1} onClick={() => onChange(page - 1)}>
        {labels?.previous ?? 'Previous'}
      </button>
      {items.map((item, index) =>
        item === 'ellipsis' ? (
          <span key={`e-${index}`} className="tsui-pagination-ellipsis">
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            className={item === page ? 'is-active' : undefined}
            aria-current={item === page ? 'page' : undefined}
            onClick={() => onChange(item)}
          >
            {item}
          </button>
        )
      )}
      <button type="button" disabled={page >= count} onClick={() => onChange(page + 1)}>
        {labels?.next ?? 'Next'}
      </button>
    </nav>
  );
}
