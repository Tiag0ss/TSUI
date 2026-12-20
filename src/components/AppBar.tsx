import type { ReactNode } from 'react';
import { cx } from '../lib/cx';

export function AppBar({
  title,
  leading,
  trailing,
  position = 'sticky',
}: {
  title?: ReactNode;
  leading?: ReactNode;
  trailing?: ReactNode;
  position?: 'static' | 'sticky' | 'fixed';
}) {
  return (
    <header className={cx('tsui-appbar', `tsui-appbar-${position}`)}>
      {leading}
      {title ? <div className="tsui-appbar-title">{title}</div> : null}
      <div className="tsui-appbar-spacer" />
      {trailing}
    </header>
  );
}
