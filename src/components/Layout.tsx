import type { CSSProperties, ElementType, HTMLAttributes, ReactNode } from 'react';
import { cx } from '../lib/cx';

type Space = number | string;

function space(value?: Space): string | undefined {
  if (value == null) return undefined;
  return typeof value === 'number' ? `${value * 0.25}rem` : value;
}

export function Box({
  as: Tag = 'div',
  className,
  children,
  ...rest
}: HTMLAttributes<HTMLElement> & { as?: ElementType; children?: ReactNode }) {
  return (
    <Tag className={cx('tsui-box', className)} {...rest}>
      {children}
    </Tag>
  );
}

export function Stack({
  direction = 'column',
  gap = 2,
  align,
  justify,
  wrap = false,
  className,
  style,
  children,
  ...rest
}: HTMLAttributes<HTMLDivElement> & {
  direction?: 'row' | 'column';
  gap?: Space;
  align?: CSSProperties['alignItems'];
  justify?: CSSProperties['justifyContent'];
  wrap?: boolean;
  children?: ReactNode;
}) {
  return (
    <div
      className={cx('tsui-stack', className)}
      style={{
        flexDirection: direction,
        gap: space(gap),
        alignItems: align,
        justifyContent: justify,
        flexWrap: wrap ? 'wrap' : undefined,
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}

export function Container({
  maxWidth = 'lg',
  className,
  children,
  ...rest
}: HTMLAttributes<HTMLDivElement> & {
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | false;
  children?: ReactNode;
}) {
  return (
    <div className={cx('tsui-container', maxWidth && `tsui-container-${maxWidth}`, className)} {...rest}>
      {children}
    </div>
  );
}

export function Grid({
  columns = 12,
  gap = 2,
  className,
  style,
  children,
  ...rest
}: HTMLAttributes<HTMLDivElement> & {
  columns?: number | string;
  gap?: Space;
  children?: ReactNode;
}) {
  return (
    <div
      className={cx('tsui-grid', className)}
      style={{
        gridTemplateColumns: typeof columns === 'number' ? `repeat(${columns}, minmax(0, 1fr))` : columns,
        gap: space(gap),
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}

export function GridItem({
  span = 12,
  className,
  style,
  children,
  ...rest
}: HTMLAttributes<HTMLDivElement> & { span?: number; children?: ReactNode }) {
  return (
    <div className={cx('tsui-grid-item', className)} style={{ gridColumn: `span ${span}`, ...style }} {...rest}>
      {children}
    </div>
  );
}

export function Masonry({
  columns = 3,
  gap = 2,
  className,
  style,
  children,
  ...rest
}: HTMLAttributes<HTMLDivElement> & { columns?: number; gap?: Space; children?: ReactNode }) {
  return (
    <div
      className={cx('tsui-masonry', className)}
      style={{ columnCount: columns, columnGap: space(gap), ...style }}
      {...rest}
    >
      {children}
    </div>
  );
}

export function Paper({
  elevation = 1,
  className,
  children,
  ...rest
}: HTMLAttributes<HTMLDivElement> & { elevation?: 0 | 1 | 2 | 3; children?: ReactNode }) {
  return (
    <div className={cx('tsui-paper', `tsui-paper-${elevation}`, className)} {...rest}>
      {children}
    </div>
  );
}

export function Divider({
  orientation = 'horizontal',
  className,
  ...rest
}: HTMLAttributes<HTMLHRElement> & { orientation?: 'horizontal' | 'vertical' }) {
  return <hr className={cx('tsui-divider', `tsui-divider-${orientation}`, className)} {...rest} />;
}
