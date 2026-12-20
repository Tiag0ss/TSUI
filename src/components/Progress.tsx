import { cx } from '../lib/cx';

export function LinearProgress({
  value,
  label = 'Loading',
}: {
  value?: number;
  label?: string;
}) {
  const determinate = typeof value === 'number';
  const clamped = determinate ? Math.max(0, Math.min(100, value)) : undefined;
  return (
    <div
      className={cx('tsui-linear', determinate ? 'is-determinate' : 'is-indeterminate')}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={clamped}
    >
      <span className="tsui-linear-bar" style={determinate ? { width: `${clamped}%` } : undefined} />
    </div>
  );
}
