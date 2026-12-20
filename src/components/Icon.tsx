import type { SVGAttributes } from 'react';
import { cx } from '../lib/cx';
import { ICON_PATHS, type IconName } from '../icons/paths';

export type { IconName };

export function Icon({
  name,
  size = 16,
  className,
  title,
  ...rest
}: SVGAttributes<SVGSVGElement> & {
  name: IconName;
  size?: number;
  title?: string;
}) {
  return (
    <svg
      className={cx('tsui-icon', className)}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      <path d={ICON_PATHS[name]} />
    </svg>
  );
}
