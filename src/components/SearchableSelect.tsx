import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { Autocomplete } from './Autocomplete';
import { Listbox } from './Listbox';

export type SelectOption = {
  value: string | number;
  label: string;
  group?: string;
  subtitle?: string;
  disabled?: boolean;
};

type SearchableSelectCommon = {
  options: SelectOption[];
  placeholder?: string;
  emptyText?: string;
  disabled?: boolean;
  autoSelectSingleOption?: boolean;
  editable?: boolean;
  freeSolo?: boolean;
  inline?: boolean;
  multiple?: boolean;
  filter?: boolean;
};

type SearchableSelectSingleProps = SearchableSelectCommon & {
  multiple?: false;
  value: string | number;
  onChange: (value: string) => void;
};

type SearchableSelectMultipleProps = SearchableSelectCommon & {
  inline: true;
  multiple: true;
  value: string[];
  onChange: (value: string[]) => void;
};

export function SearchableSelect(props: SearchableSelectSingleProps): ReturnType<typeof SearchableSelectClosed>;
export function SearchableSelect(props: SearchableSelectMultipleProps): ReturnType<typeof SearchableSelectClosed>;
export function SearchableSelect({
  value,
  onChange,
  options,
  placeholder = 'Select',
  emptyText = 'None',
  disabled = false,
  autoSelectSingleOption = false,
  editable = false,
  freeSolo = false,
  inline = false,
  multiple = false,
  filter = false,
}: SearchableSelectCommon & {
  value: string | number | string[];
  onChange: ((value: string) => void) | ((value: string[]) => void);
}) {
  if (inline) {
    return (
      <Listbox
        options={options.map((option) => ({
          value: String(option.value),
          label: option.label,
          disabled: option.disabled,
        }))}
        value={multiple ? (Array.isArray(value) ? value : []) : String(value ?? '')}
        multiple={multiple}
        filter={filter}
        emptyLabel={emptyText === 'None' ? 'No matches' : emptyText}
        onChange={(next) => {
          if (multiple) (onChange as (value: string[]) => void)(Array.isArray(next) ? next : next ? [next] : []);
          else (onChange as (value: string) => void)(Array.isArray(next) ? (next[0] ?? '') : next);
        }}
      />
    );
  }
  if (editable) {
    return (
      <Autocomplete
        value={Array.isArray(value) ? value.join(', ') : String(value ?? '')}
        onChange={(next) => (onChange as (value: string) => void)(next)}
        options={options.map((option) => ({ value: String(option.value), label: option.label }))}
        placeholder={placeholder}
        freeSolo={freeSolo}
        disabled={disabled}
      />
    );
  }
  return (
    <SearchableSelectClosed
      value={Array.isArray(value) ? (value[0] ?? '') : value}
      onChange={onChange as (value: string) => void}
      options={options}
      placeholder={placeholder}
      emptyText={emptyText}
      disabled={disabled}
      autoSelectSingleOption={autoSelectSingleOption}
    />
  );
}

function SearchableSelectClosed({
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
                      if (option.disabled) return;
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
