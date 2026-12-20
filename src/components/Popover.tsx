import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ClickAwayListener } from './ClickAwayListener';

export function Popover({
  open,
  anchor,
  children,
  onClose,
}: {
  open?: boolean;
  anchor: ReactNode;
  children: ReactNode;
  onClose?: () => void;
}) {
  const [internal, setInternal] = useState(false);
  const uncontrolled = open == null;
  const visible = uncontrolled ? internal : open;
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!visible) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setInternal(false);
        onClose?.();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [visible, onClose]);

  return (
    <ClickAwayListener
      onClickAway={() => {
        setInternal(false);
        onClose?.();
      }}
    >
      <div className="tsui-popover" ref={rootRef}>
        <div
          className="tsui-popover-anchor"
          onClick={() => {
            if (uncontrolled) setInternal((value) => !value);
          }}
        >
          {anchor}
        </div>
        {visible ? <div className="tsui-popover-panel">{children}</div> : null}
      </div>
    </ClickAwayListener>
  );
}
