import type { ReactNode } from 'react';

export type ImageListItem = {
  id: string;
  src: string;
  alt: string;
  title?: ReactNode;
};

export function ImageList({
  items,
  columns = 3,
  onItemClick,
}: {
  items: ImageListItem[];
  columns?: number;
  onItemClick?: (item: ImageListItem) => void;
}) {
  return (
    <div className="tsui-image-list" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          className="tsui-image-list-item"
          onClick={() => onItemClick?.(item)}
        >
          <img src={item.src} alt={item.alt} />
          {item.title ? <span>{item.title}</span> : null}
        </button>
      ))}
    </div>
  );
}
