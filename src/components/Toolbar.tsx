import {
  Children,
  isValidElement,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactElement,
  type ReactNode,
  type SelectHTMLAttributes,
} from 'react';
import { createPortal } from 'react-dom';
import { cx } from '../lib/cx';
import { Button } from './Button';
import { Icon } from './Icon';

export function Toolbar({
  children,
  overflow,
}: {
  children: ReactNode;
  overflow?: ReactNode;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const overflowRef = useRef<HTMLDivElement>(null);
  const [overflowing, setOverflowing] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const node = rowRef.current;
    if (!node) return;
    const check = () => setOverflowing(node.scrollWidth > node.clientWidth + 1);
    check();
    const observer = new ResizeObserver(check);
    observer.observe(node);
    return () => observer.disconnect();
  }, [children]);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (!overflowRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('mousedown', onPointer);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('mousedown', onPointer);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div className="tsui-toolbar" role="toolbar">
      <div className="tsui-toolbar-row" ref={rowRef}>
        {children}
      </div>
      {overflow || overflowing ? (
        <div className="tsui-toolbar-overflow" ref={overflowRef}>
          <Button
            variant="toolbar"
            aria-label="More actions"
            aria-haspopup="menu"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            <Icon name="ellipsis" />
          </Button>
          {open ? (
            <div className="tsui-toolbar-overflow-menu" role="menu" onClick={() => setOpen(false)}>
              {overflow ?? children}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export function ToolbarSpacer() {
  return <span className="tsui-toolbar-spacer" />;
}

export function ToolbarSeparator() {
  return <span className="tsui-toolbar-separator" aria-hidden />;
}

type ToolbarSelectOption = {
  value: string;
  label: string;
  disabled?: boolean;
};

function readToolbarOptions(children: ReactNode): ToolbarSelectOption[] {
  const options: ToolbarSelectOption[] = [];
  Children.forEach(children, (child) => {
    if (!isValidElement(child) || child.type !== 'option') return;
    const option = child as ReactElement<{ value?: string | number; disabled?: boolean; children?: ReactNode }>;
    const label = String(option.props.children ?? option.props.value ?? '');
    options.push({
      value: String(option.props.value ?? label),
      label,
      disabled: option.props.disabled,
    });
  });
  return options;
}

export function ToolbarSelect({
  children,
  value,
  defaultValue,
  onChange,
  disabled = false,
  className,
  id,
  'aria-label': ariaLabel,
}: SelectHTMLAttributes<HTMLSelectElement> & { children: ReactNode }) {
  const options = readToolbarOptions(children);
  const [internal, setInternal] = useState(String(defaultValue ?? options[0]?.value ?? ''));
  const [open, setOpen] = useState(false);
  const [menuStyle, setMenuStyle] = useState<CSSProperties>({});
  const rootRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const current = value != null ? String(value) : internal;
  const selected = options.find((option) => option.value === current) ?? options[0];

  useEffect(() => {
    if (!open) return;
    const update = () => {
      const rect = rootRef.current?.getBoundingClientRect();
      if (!rect) return;
      setMenuStyle({
        position: 'fixed',
        left: rect.left,
        minWidth: Math.max(rect.width, 120),
        top: rect.bottom + 6,
        zIndex: 2147483000,
      });
    };
    const onPointer = (event: MouseEvent) => {
      const target = event.target as Node;
      if (!rootRef.current?.contains(target) && !menuRef.current?.contains(target)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    update();
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, true);
    window.addEventListener('mousedown', onPointer);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update, true);
      window.removeEventListener('mousedown', onPointer);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const choose = (next: string) => {
    if (value == null) setInternal(next);
    onChange?.({ target: { value: next }, currentTarget: { value: next } } as ChangeEvent<HTMLSelectElement>);
    setOpen(false);
  };

  return (
    <div className={cx('tsui-toolbar-select-wrap', className)} ref={rootRef}>
      <button
        type="button"
        id={id}
        className="tsui-toolbar-select"
        disabled={disabled}
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => !disabled && setOpen((currentOpen) => !currentOpen)}
      >
        <span>{selected?.label ?? ''}</span>
        <Icon name="chevron-down" size={14} />
      </button>
      {open
        ? createPortal(
            <div ref={menuRef} className="tsui-select-menu tsui-toolbar-select-menu" style={menuStyle} role="listbox">
              {options.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  role="option"
                  aria-selected={option.value === current}
                  disabled={option.disabled}
                  className={cx('tsui-select-option', option.value === current && 'is-active')}
                  onClick={() => !option.disabled && choose(option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>,
            document.body
          )
        : null}
    </div>
  );
}

export function SplitButton({
  label,
  onClick,
  items,
  disabled = false,
}: {
  label: ReactNode;
  onClick?: () => void;
  items: Array<{ id: string; label: string; onClick?: () => void }>;
  disabled?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('mousedown', onPointer);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('mousedown', onPointer);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div className={`tsui-split-btn${open ? ' is-open' : ''}`} ref={rootRef}>
      <Button className="tsui-split-btn-action" disabled={disabled} onClick={onClick}>
        {label}
      </Button>
      <Button
        className="tsui-split-btn-toggle"
        disabled={disabled}
        aria-label="More"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <Icon name="chevron-down" />
      </Button>
      {open ? (
        <div className="tsui-split-btn-menu" role="menu">
          {items.map((item) => (
            <Button
              key={item.id}
              variant="secondary"
              role="menuitem"
              onClick={() => {
                item.onClick?.();
                setOpen(false);
              }}
            >
              {item.label}
            </Button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function SplitterLayout({
  start,
  end,
  orientation = 'horizontal',
  defaultSize = 40,
}: {
  start: ReactNode;
  end: ReactNode;
  orientation?: 'horizontal' | 'vertical';
  defaultSize?: number;
}) {
  const [size, setSize] = useState(defaultSize);
  const rootRef = useRef<HTMLDivElement>(null);

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    const root = rootRef.current;
    if (!root) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const move = (moveEvent: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      const next =
        orientation === 'horizontal'
          ? ((moveEvent.clientX - rect.left) / rect.width) * 100
          : ((moveEvent.clientY - rect.top) / rect.height) * 100;
      setSize(Math.min(80, Math.max(20, next)));
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };

  return (
    <div
      ref={rootRef}
      className={`tsui-splitter tsui-splitter-${orientation}`}
      style={
        orientation === 'horizontal'
          ? { gridTemplateColumns: `${size}% 6px 1fr` }
          : { gridTemplateRows: `${size}% 6px 1fr` }
      }
    >
      <div className="tsui-splitter-pane">{start}</div>
      <div className="tsui-splitter-handle" onPointerDown={onPointerDown} role="separator" aria-orientation={orientation} />
      <div className="tsui-splitter-pane">{end}</div>
    </div>
  );
}