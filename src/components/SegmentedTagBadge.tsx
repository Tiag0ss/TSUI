import { Badge } from './Badge';

export function SegmentedTagBadge({ name, color }: { name: string; color?: string | null }) {
  const segments = String(name || '')
    .split('/')
    .map((segment) => segment.trim())
    .filter(Boolean);
  const label = segments.join(' / ') || 'Tag';
  return <Badge color={color || undefined}>{label}</Badge>;
}
