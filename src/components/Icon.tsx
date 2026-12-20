import type { SVGAttributes } from 'react';
import { cx } from '../lib/cx';
import { ICONS, type IconName } from '../icons/paths';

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
  const Glyph = ICONS[name];
  return (
    <Glyph
      className={cx('tsui-icon', className)}
      size={size}
      strokeWidth={1.8}
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      {...rest}
    >
      {title ? <title>{title}</title> : null}
    </Glyph>
  );
}
