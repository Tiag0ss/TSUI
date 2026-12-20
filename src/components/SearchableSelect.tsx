import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';

export type SelectOption = {
  value: string | number;
  label: string;
  group?: string;
  subtitle?: string;
};

export function SearchableSelect({
  value,
  onChange,
  options,
  placeholder = 'Select',
  emptyText = 'None',
  disabled = false,
  autoSelectSingleOption = false,
}: {
  value: string | number;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  emptyText?: string;
  disabled?: boolean;
  autoSelectSingleOption?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [menuStyle, setMenuStyle] = useState<CSSProperties>({});
  const rootRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return options.filter(
      (option) => option.label.toLowerCase().includes(q) || (option.group || '').toLowerCase().includes(q)
    );
  }, [options, search]);

  const selected = options.find((option) => String(option.value) === String(value));

  useEffect(() => {
    if (!autoSelectSingleOption || disabled) return;
    if (value !== '' && value != null && String(value) !== '0') return;
    if (options.length !== 1) return;
    onChange(String(options[0].value));
  }, [autoSelectSingleOption, disabled, value, options, onChange]);

  useEffect(() => {
    const onPointer = (event: MouseEvent) => {
      const target = event.target as Node;
      if (!rootRef.current?.contains(target) && !menuRef.current?.contains(target)) {
        setOpen(false);
        setSearch('');
      }
    };
    document.addEventListener('mousedown', onPointer);
    return () => document.removeEventListener('mousedown', onPointer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const update = () => {
      const rect = rootRef.current?.getBoundingClientRect();
      if (!rect) return;
      setMenuStyle({
        position: 'fixed',
        left: rect.left,
        width: rect.width,
        top: rect.bottom + 6,
        zIndex: 2147483000,
      });
    };
    update();
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, true);
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update, true);
    };
  }, [open]);

  return (
    <div ref={rootRef}>
      <button
        type="button"
        className="tsui-input"
        disabled={disabled}
        onClick={() => !disabled && setOpen((v) => !v)}
        style={{ textAlign: 'left' }}
      >
        {selected ? selected.label : placeholder}
      </button>
      {open
        ? createPortal(
            <div ref={menuRef} className="tsui-select-menu" style={menuStyle}>
              <div style={{ padding: '0.45rem' }}>
                <input
                  className="tsui-input"
                  value={search}
                  placeholder={`Search ${placeholder.toLowerCase()}`}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </div>
              <div style={{ overflow: 'auto' }}>
                <div
                  className="tsui-select-option"
                  onClick={() => {
                    onChange('');
                    setOpen(false);
                  }}
                >
                  {emptyText}
                </div>
                {filtered.length === 0 ? <div className="tsui-select-option">No results found</div> : null}
                {filtered.map((option) => (
                  <div
                    key={String(option.value)}
                    className={`tsui-select-option ${String(option.value) === String(value) ? 'is-active' : ''}`}
                    onClick={() => {
                      onChange(String(option.value));
                      setOpen(false);
                      setSearch('');
                    }}
                  >
                    {option.group ? <div className="tsui-select-group">{option.group}</div> : null}
                    {option.label}
                  </div>
                ))}
              </div>
            </div>,
            document.body
          )
        : null}
    </div>
  );
}
