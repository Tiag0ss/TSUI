import { useState } from 'react';
import { ClickAwayListener } from './ClickAwayListener';

export type MenubarMenu = {
  id: string;
  label: string;
  items: Array<{ id: string; label: string; onClick?: () => void; disabled?: boolean }>;
};

export function Menubar({ menus }: { menus: MenubarMenu[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  return (
    <ClickAwayListener onClickAway={() => setOpenId(null)}>
      <div className="tsui-menubar" role="menubar">
        {menus.map((menu) => (
          <div key={menu.id} className="tsui-menubar-menu">
            <button
              type="button"
              role="menuitem"
              aria-expanded={openId === menu.id}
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
