import { cx } from '../lib/cx';

export function Skeleton({
  variant = 'rect',
  width,
  height,
  className,
}: {
  variant?: 'text' | 'rect' | 'circular';
  width?: number | string;
  height?: number | string;
  className?: string;
}) {
  return (
    <span
      className={cx('tsui-skeleton-block', `tsui-skeleton-${variant}`, className)}
      style={{ width, height: height ?? (variant === 'text' ? '0.85rem' : undefined) }}
      aria-hidden
    />
  );
}
