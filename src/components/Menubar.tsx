import { useRef, useState, type KeyboardEvent } from 'react';
import { ClickAwayListener } from './ClickAwayListener';

export type MenubarMenu = {
  id: string;
  label: string;
  items: Array<{ id: string; label: string; onClick?: () => void; disabled?: boolean }>;
};

function menuButtons(root: HTMLElement | null) {
  return Array.from(root?.querySelectorAll<HTMLElement>(':scope > .tsui-menubar-menu > [role="menuitem"]') ?? []);
}

function itemButtons(root: HTMLElement | null) {
  return Array.from(root?.querySelectorAll<HTMLElement>('.tsui-dropdown-menu [role="menuitem"]:not(:disabled)') ?? []);
}

export function Menubar({ menus }: { menus: MenubarMenu[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  const focusMenu = (index: number) => {
    const buttons = menuButtons(rootRef.current);
    if (!buttons.length) return;
    buttons[(index + buttons.length) % buttons.length]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const buttons = menuButtons(rootRef.current);
    const current = buttons.findIndex((button) => button === document.activeElement || button.contains(document.activeElement));
    if (event.key === 'Escape') {
      event.preventDefault();
      setOpenId(null);
      buttons[Math.max(0, current)]?.focus();
      return;
    }
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      const next = current < 0 ? 0 : current + (event.key === 'ArrowRight' ? 1 : -1);
      const menu = menus[(next + menus.length) % menus.length];
      focusMenu(next);
      if (openId && menu) setOpenId(menu.id);
      return;
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const menu = menus[Math.max(0, current)];
      if (!openId && menu) {
        setOpenId(menu.id);
        queueMicrotask(() => itemButtons(rootRef.current)[event.key === 'ArrowUp' ? itemButtons(rootRef.current).length - 1 : 0]?.focus());
        return;
      }
      const items = itemButtons(rootRef.current);
      if (!items.length) return;
      const index = items.findIndex((item) => item === document.activeElement);
      const delta = event.key === 'ArrowDown' ? 1 : -1;
      items[(index + delta + items.length) % items.length]?.focus();
    }
  };

  return (
    <ClickAwayListener onClickAway={() => setOpenId(null)}>
      <div className="tsui-menubar" role="menubar" ref={rootRef} onKeyDown={onKeyDown}>
        {menus.map((menu) => (
          <div key={menu.id} className="tsui-menubar-menu">
            <button
              type="button"
              role="menuitem"
              aria-expanded={openId === menu.id}
              aria-haspopup="menu"
              onClick={() => setOpenId((current) => (current === menu.id ? null : menu.id))}
            >
              {menu.label}
            </button>
            {openId === menu.id ? (
              <div className="tsui-dropdown-menu" role="menu">
                {menu.items.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="tsui-dropdown-item"
                    role="menuitem"
                    disabled={item.disabled}
                    onClick={() => {
                      item.onClick?.();
                      setOpenId(null);
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </ClickAwayListener>
  );
}
