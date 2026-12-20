export function SegmentedTagBadge({ name, color }: { name: string; color?: string | null }) {
  const segments = String(name || '')
    .split('/')
    .map((segment) => segment.trim())
    .filter(Boolean);
  const parts = segments.length > 0 ? segments : ['Tag'];
  return (
    <span
      className="tsui-seg-tag"
      style={
        color
          ? {
              borderColor: `${color}66`,
              color,
            }
          : undefined
      }
    >
      {parts.map((segment, index) => (
        <span key={`${segment}-${index}`} className="tsui-seg-tag-part">
          {segment}
        </span>
      ))}
    </span>
  );
}
