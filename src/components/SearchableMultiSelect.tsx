import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { Chip } from './Chip';
import type { SelectOption } from './SearchableSelect';
import { TextBox } from './TextBox';

export function SearchableMultiSelect({
  values,
  onChange,
  options,
  placeholder = 'Select',
  disabled = false,
  allowCreate = false,
  createLabel = 'Add',
  onCreateOption,
}: {
  values: Array<string | number>;
  onChange: (values: Array<string | number>) => void;
  options: SelectOption[];
  placeholder?: string;
  disabled?: boolean;
  allowCreate?: boolean;
  createLabel?: string;
  onCreateOption?: (inputValue: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [menuStyle, setMenuStyle] = useState<CSSProperties>({});
  const rootRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return options.filter(
      (option) =>
        option.label.toLowerCase().includes(q) || (option.subtitle || '').toLowerCase().includes(q)
    );
  }, [options, search]);

  const selected = [
    ...options.filter((option) => values.some((value) => String(value) === String(option.value))),
    ...values
      .filter((value) => !options.some((option) => String(option.value) === String(value)))
      .map((value) => ({ value, label: String(value) })),
  ];
  const canCreate =
    allowCreate &&
    !!onCreateOption &&
    search.trim().length > 0 &&
    !options.some((option) => option.label.trim().toLowerCase() === search.trim().toLowerCase());

  const isSelected = (value: string | number) => values.some((item) => String(item) === String(value));

  const toggle = (value: string | number) => {
    if (isSelected(value)) onChange(values.filter((item) => String(item) !== String(value)));
    else onChange([...values, value]);
  };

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
    inputRef.current?.focus();
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, true);
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update, true);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="tsui-multiselect">
      <div
        className={`tsui-multiselect-trigger ${disabled ? 'is-disabled' : ''}`}
        onClick={() => {
          if (!disabled) setOpen((value) => !value);
        }}
      >
        <div className="tsui-multiselect-values">
          {selected.length === 0 ? <span className="tsui-multiselect-placeholder">{placeholder}</span> : null}
          {selected.map((option) => (
            <Chip
              key={String(option.value)}
              label={option.label}
              disabled={disabled}
              onDelete={disabled ? undefined : () => toggle(option.value)}
            />
          ))}
        </div>
        <span className="tsui-multiselect-caret" aria-hidden>
          ▾
        </span>
      </div>
      {open
        ? createPortal(
            <div ref={menuRef} className="tsui-select-menu" style={menuStyle}>
              <div className="tsui-multiselect-search">
                <TextBox
                  ref={inputRef}
                  value={search}
                  placeholder="Search"
                  disabled={disabled}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </div>
              <div className="tsui-multiselect-options">
                {canCreate ? (
                  <button
                    type="button"
                    className="tsui-select-option"
                    onClick={() => {
                      onCreateOption?.(search.trim());
                      setSearch('');
                    }}
                  >
                    {createLabel} “{search.trim()}”
                  </button>
                ) : null}
                {filtered.length === 0 ? <div className="tsui-select-option">No results found</div> : null}
                {filtered.map((option) => (
                  <button
                    key={String(option.value)}
                    type="button"
                    className={`tsui-select-option ${isSelected(option.value) ? 'is-active' : ''}`}
                    onClick={() => toggle(option.value)}
                  >
                    <span className="tsui-multiselect-check" aria-hidden>
                      {isSelected(option.value) ? '✓' : ''}
                    </span>
                    <span>
                      {option.label}
                      {option.subtitle ? <div className="tsui-hint">{option.subtitle}</div> : null}
                    </span>
                  </button>
                ))}
              </div>
            </div>,
            document.body
          )
        : null}
    </div>
  );
}
