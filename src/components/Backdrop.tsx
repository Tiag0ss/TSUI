import { cx } from '../lib/cx';

export function Backdrop({
  open,
  invisible = false,
  onClick,
}: {
  open: boolean;
  invisible?: boolean;
  onClick?: () => void;
}) {
  if (!open) return null;
  return <div className={cx('tsui-backdrop', invisible && 'is-invisible')} onClick={onClick} />;
}
