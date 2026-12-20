export type MeterItem = {
  label: string;
  value: number;
  color?: string;
};

export function MeterGroup({
  items,
  max = 100,
  orientation = 'horizontal',
}: {
  items: MeterItem[];
  max?: number;
  orientation?: 'horizontal' | 'vertical';
}) {
  const total = items.reduce((sum, item) => sum + item.value, 0);
  return (
    <div className={`tsui-meter is-${orientation}`} role="meter" aria-valuemin={0} aria-valuemax={max} aria-valuenow={total}>
      <div className="tsui-meter-track">
        {items.map((item) => (
          <span
            key={item.label}
            className="tsui-meter-bar"
            style={{
              [orientation === 'horizontal' ? 'width' : 'height']: `${Math.max(0, (item.value / max) * 100)}%`,
              background: item.color ?? 'var(--tsui-accent)',
            }}
            title={`${item.label}: ${item.value}`}
          />
        ))}
      </div>
      <ul className="tsui-meter-legend">
        {items.map((item) => (
          <li key={item.label}>
            <span style={{ background: item.color ?? 'var(--tsui-accent)' }} />
            {item.label} ({item.value})
          </li>
        ))}
      </ul>
    </div>
  );
}
