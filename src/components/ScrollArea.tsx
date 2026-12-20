import type { CSSProperties, ReactNode } from 'react';
import { cx } from '../lib/cx';

export function ScrollArea({
  children,
  height,
  className,
}: {
  children: ReactNode;
  height?: number | string;
  className?: string;
}) {
  const style: CSSProperties | undefined = height != null ? { maxHeight: height } : undefined;
  return (
    <div className={cx('tsui-scroll-area', className)} style={style}>
      {children}
    </div>
  );
}
