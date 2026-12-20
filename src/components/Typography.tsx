import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import { cx } from '../lib/cx';

export type TypographyVariant = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'body' | 'caption' | 'overline';

const TAG: Record<TypographyVariant, ElementType> = {
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
  h5: 'h5',
  h6: 'h6',
  body: 'p',
  caption: 'span',
  overline: 'span',
};

export function Typography({
  variant = 'body',
  as,
  muted = false,
  className,
  children,
  ...rest
}: HTMLAttributes<HTMLElement> & {
  variant?: TypographyVariant;
  as?: ElementType;
  muted?: boolean;
  children?: ReactNode;
}) {
  const Tag = as ?? TAG[variant];
  return (
    <Tag className={cx('tsui-type', `tsui-type-${variant}`, muted && 'is-muted', className)} {...rest}>
      {children}
    </Tag>
  );
}
