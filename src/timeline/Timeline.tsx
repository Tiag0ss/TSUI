import { Badge } from '../components/Badge';

export type TimelineItem = {
  id: string;
  title: string;
  subtitle?: string;
  at: string;
  color?: string;
  badge?: string;
  meta?: Record<string, unknown>;
};

export function Timeline({
  items,
  onItemClick,
}: {
  items: TimelineItem[];
  onItemClick?: (item: TimelineItem) => void;
}) {
  return (
    <ol className="tsui-timeline">
      {items.map((item) => (
        <li key={item.id} className="tsui-timeline-item">
          <span className="tsui-timeline-dot" style={item.color ? { background: item.color } : undefined} aria-hidden />
          <button
            type="button"
            className="tsui-btn tsui-btn-ghost"
            style={{ width: '100%', height: 'auto', justifyContent: 'flex-start', padding: '0.35rem 0.5rem' }}
            onClick={() => onItemClick?.(item)}
          >
            <span style={{ display: 'flex', width: '100%', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <strong>{item.title}</strong>
              {item.badge ? <Badge>{item.badge}</Badge> : null}
              {item.at ? <span className="tsui-hint" style={{ marginLeft: 'auto' }}>{item.at}</span> : null}
            </span>
            {item.subtitle ? <span className="tsui-hint" style={{ display: 'block', textAlign: 'left' }}>{item.subtitle}</span> : null}
          </button>
        </li>
      ))}
    </ol>
  );
}
