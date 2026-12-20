import type { ButtonHTMLAttributes, DragEventHandler, HTMLAttributes, ReactNode } from 'react';
import { cx } from '../lib/cx';

export function List({ className, children, ...rest }: HTMLAttributes<HTMLUListElement> & { children?: ReactNode }) {
  return (
    <ul className={cx('tsui-list', className)} {...rest}>
      {children}
    </ul>
  );
}

export function ListItem({
  className,
  children,
  secondary,
  leading,
  trailing,
  ...rest
}: HTMLAttributes<HTMLLIElement> & {
  children?: ReactNode;
  secondary?: ReactNode;
  leading?: ReactNode;
  trailing?: ReactNode;
}) {
  return (
    <li className={cx('tsui-list-item', className)} {...rest}>
      {leading ? <span className="tsui-list-leading">{leading}</span> : null}
      <span className="tsui-list-text">
        <span>{children}</span>
        {secondary ? <span className="tsui-list-secondary">{secondary}</span> : null}
      </span>
      {trailing ? <span className="tsui-list-trailing">{trailing}</span> : null}
    </li>
  );
}

export function ListItemButton({
  className,
  children,
  selected = false,
  draggable,
  onDragStart,
  onDragEnd,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  selected?: boolean;
  children?: ReactNode;
  draggable?: boolean;
  onDragStart?: DragEventHandler<HTMLLIElement>;
  onDragEnd?: DragEventHandler<HTMLLIElement>;
}) {
  return (
    <li className="tsui-list-item-wrap" draggable={draggable} onDragStart={onDragStart} onDragEnd={onDragEnd}>
      <button type="button" className={cx('tsui-list-button', selected && 'is-selected', className)} {...rest}>
        {children}
      </button>
    </li>
  );
}
