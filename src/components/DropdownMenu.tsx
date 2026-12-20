import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { Button } from './Button';
import { cx } from '../lib/cx';

export type DropdownItem = {
  id: string;
  label: string;
  onClick?: () => void;
  href?: string;
  disabled?: boolean;
  separator?: boolean;
  children?: DropdownItem[];
};

function Submenu({
  item,
  onClose,
}: {
  item: DropdownItem;
  onClose: () => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className={cx('tsui-dropdown-submenu', open && 'is-open')}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className="tsui-dropdown-item tsui-dropdown-parent"
        disabled={item.disabled}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {item.label}
        <span aria-hidden="true">›</span>
      </button>
      {open ? (
        <div className="tsui-dropdown-menu tsui-dropdown-nested" role="menu">
          <MenuItems items={item.children ?? []} onClose={onClose} />
        </div>
      ) : null}
    </div>
  );
}

function MenuItems({
  items,
  onClose,
}: {
  items: DropdownItem[];
  onClose: () => void;
}) {
  return (
    <>
      {items.map((item) => {
        if (item.separator) return <div key={item.id} className="tsui-dropdown-separator" role="separator" />;
        if (item.children?.length) {
          return <Submenu key={item.id} item={item} onClose={onClose} />;
        }
        const className = cx('tsui-dropdown-item', item.disabled && 'is-disabled');
        if (item.href && !item.disabled) {
          return (
            <a
              key={item.id}
              href={item.href}
              className={className}
              role="menuitem"
              onClick={() => {
                item.onClick?.();
                onClose();
              }}
            >
              {item.label}
            </a>
          );
        }
        return (
          <button
            key={item.id}
            type="button"
            className={className}
            role="menuitem"
            disabled={item.disabled}
            onClick={() => {
              item.onClick?.();
              onClose();
            }}
          >
            {item.label}
          </button>
        );
      })}
    </>
  );
}

export function DropdownMenu({
  label,
  items,
}: {
  label: ReactNode;
  items: DropdownItem[];
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: globalThis.MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener('mousedown', onPointer);
    return () => window.removeEventListener('mousedown', onPointer);
  }, [open]);

  return (
    <div className="tsui-dropdown" ref={rootRef}>
      <Button variant="secondary" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-haspopup="menu">
        {label}
      </Button>
      {open ? (
        <div className="tsui-dropdown-menu" role="menu">
          <MenuItems items={items} onClose={() => setOpen(false)} />
        </div>
      ) : null}
    </div>
  );
}

export function ContextMenu({
  items,
  children,
}: {
  items: DropdownItem[];
  children: ReactNode;
}) {
  const [point, setPoint] = useState<{ x: number; y: number } | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!point) return;
    const onPointer = (event: globalThis.MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setPoint(null);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPoint(null);
    };
    window.addEventListener('mousedown', onPointer);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('mousedown', onPointer);
      window.removeEventListener('keydown', onKey);
    };
  }, [point]);

  const onContextMenu = (event: MouseEvent<HTMLDivElement>) => {
    event.preventDefault();
    setPoint({ x: event.clientX, y: event.clientY });
  };

  return (
    <div className="tsui-context-menu" onContextMenu={onContextMenu}>
      {children}
      {point ? (
        <div
          ref={menuRef}
          className="tsui-dropdown-menu is-fixed"
          role="menu"
          style={{ top: point.y, left: point.x }}
        >
          <MenuItems items={items} onClose={() => setPoint(null)} />
        </div>
      ) : null}
    </div>
  );
}
