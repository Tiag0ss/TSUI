import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { createPortal } from 'react-dom';
import { Autocomplete } from './Autocomplete';
import { Listbox } from './Listbox';
import { useFieldControl } from './Field';

export type SelectOption = {
  value: string | number;
  label: string;
  group?: string;
  subtitle?: string;
  disabled?: boolean;
};

export type SelectLabels = {
  placeholder?: string;
  empty?: string;
  search?: string;
  noResults?: string;
  filter?: string;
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
  labels?: SelectLabels;
  id?: string;
};

type SearchableSelectSingleProps<T extends string | number = string> = SearchableSelectCommon & {
  multiple?: false;
  value: T | '';
  onChange: (value: T | '') => void;
};

type SearchableSelectMultipleProps<T extends string | number = string> = SearchableSelectCommon & {
  inline: true;
  multiple: true;
  value: T[];
  onChange: (value: T[]) => void;
};

export function SearchableSelect<T extends string | number = string>(
  props: SearchableSelectSingleProps<T>,
): ReturnType<typeof SearchableSelectClosed>;
export function SearchableSelect<T extends string | number = string>(
  props: SearchableSelectMultipleProps<T>,
): ReturnType<typeof SearchableSelectClosed>;
export function SearchableSelect<T extends string | number = string>({
  value,
  onChange,
  options,
  placeholder,
  emptyText,
  disabled = false,
  autoSelectSingleOption = false,
  editable = false,
  freeSolo = false,
  inline = false,
  multiple = false,
  filter = false,
  labels,
  id,
}: SearchableSelectCommon & {
  value: T | '' | T[];
  onChange: ((value: T | '') => void) | ((value: T[]) => void);
}) {
  const resolvedPlaceholder = placeholder ?? labels?.placeholder ?? 'Select';
  const resolvedEmpty = emptyText ?? labels?.empty ?? 'None';

  if (inline) {
    return (
      <Listbox
        options={options}
        value={multiple ? (Array.isArray(value) ? value : []) : Array.isArray(value) ? (value[0] ?? '') : value}
        multiple={multiple}
        filter={filter}
        emptyLabel={resolvedEmpty === 'None' ? (labels?.noResults ?? 'No matches') : resolvedEmpty}
        filterPlaceholder={labels?.filter ?? 'Filter'}
        onChange={(next) => {
          if (multiple) (onChange as (value: T[]) => void)(Array.isArray(next) ? (next as T[]) : next === '' ? [] : [next as T]);
          else (onChange as (value: T | '') => void)(Array.isArray(next) ? ((next[0] as T | undefined) ?? '') : (next as T | ''));
        }}
      />
    );
  }
  if (editable) {
    return (
      <Autocomplete
        id={id}
        value={Array.isArray(value) ? value.join(', ') : String(value ?? '')}
        onChange={(next) => (onChange as (value: T | '') => void)(next as T | '')}
        options={options.map((option) => ({ value: String(option.value), label: option.label }))}
        placeholder={resolvedPlaceholder}
        freeSolo={freeSolo}
        disabled={disabled}
        emptyLabel={labels?.noResults ?? 'No matches'}
      />
    );
  }
  return (
    <SearchableSelectClosed
      id={id}
      value={Array.isArray(value) ? (value[0] ?? '') : value}
      onChange={onChange as (value: T | '') => void}
      options={options}
      placeholder={resolvedPlaceholder}
      emptyText={resolvedEmpty}
      disabled={disabled}
      autoSelectSingleOption={autoSelectSingleOption}
      searchLabel={labels?.search}
      noResultsLabel={labels?.noResults ?? 'No results found'}
    />
  );
}

function SearchableSelectClosed<T extends string | number>({
  id,
  value,
  onChange,
  options,
  placeholder = 'Select',
  emptyText = 'None',
  disabled = false,
  autoSelectSingleOption = false,
  searchLabel,
  noResultsLabel = 'No results found',
}: {
  id?: string;
  value: T | '';
  onChange: (value: T | '') => void;
  options: SelectOption[];
  placeholder?: string;
  emptyText?: string;
  disabled?: boolean;
  autoSelectSingleOption?: boolean;
  searchLabel?: string;
  noResultsLabel?: string;
}) {
  const field = useFieldControl();
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [active, setActive] = useState(0);
  const [menuStyle, setMenuStyle] = useState<CSSProperties>({});
  const rootRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return options.filter(
      (option) => option.label.toLowerCase().includes(q) || (option.group || '').toLowerCase().includes(q),
    );
  }, [options, search]);

  const selected = options.find((option) => String(option.value) === String(value));
  const items = [{ value: '' as const, label: emptyText, disabled: false }, ...filtered];

  const close = () => {
    setOpen(false);
    setSearch('');
    triggerRef.current?.focus();
  };

  const choose = (next: T | '') => {
    onChange(next);
    close();
  };

  useEffect(() => {
    if (!autoSelectSingleOption || disabled) return;
    if (value !== '' && value != null && String(value) !== '0') return;
    if (options.length !== 1) return;
    onChange(options[0]!.value as T);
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
    searchRef.current?.focus();
    setActive(0);
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, true);
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update, true);
    };
  }, [open]);

  const onTriggerKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setOpen(true);
    }
  };

  const onMenuKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
      return;
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp' || event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      setActive((index) => {
        if (event.key === 'Home') return 0;
        if (event.key === 'End') return Math.max(0, items.length - 1);
        const delta = event.key === 'ArrowDown' ? 1 : -1;
        return Math.max(0, Math.min(items.length - 1, index + delta));
      });
      return;
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      const item = items[active];
      if (!item || item.disabled) return;
      choose(item.value === '' ? '' : (item.value as T));
    }
  };

  return (
    <div ref={rootRef}>
      <button
        ref={triggerRef}
        type="button"
        id={id ?? field?.id}
        className="tsui-input"
        disabled={disabled}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-invalid={field?.invalid || undefined}
        aria-describedby={field?.describedBy}
        data-filled={selected ? 'true' : 'false'}
        data-empty={selected ? undefined : 'true'}
        onClick={() => !disabled && setOpen((current) => !current)}
        onKeyDown={onTriggerKey}
        style={{ textAlign: 'start' }}
      >
        {selected ? selected.label : placeholder}
      </button>
      {open
        ? createPortal(
            <div
              ref={menuRef}
              className="tsui-select-menu"
              style={menuStyle}
              onKeyDown={onMenuKey}
            >
              <div style={{ padding: '0.45rem' }}>
                <input
                  ref={searchRef}
                  className="tsui-input"
                  value={search}
                  placeholder={searchLabel ?? `Search ${placeholder.toLowerCase()}`}
                  aria-label={searchLabel ?? `Search ${placeholder.toLowerCase()}`}
                  aria-controls={listId}
                  autoComplete="off"
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setActive(0);
                  }}
                />
              </div>
              <div id={listId} role="listbox" aria-activedescendant={`${listId}-${active}`} style={{ overflow: 'auto' }}>
                {filtered.length === 0 ? <div className="tsui-select-option">{noResultsLabel}</div> : null}
                {items.map((option, index) =>
                  option.value === '' && filtered.length === 0 && search ? null : (
                    <div
                      key={option.value === '' ? '__empty' : String(option.value)}
                      id={`${listId}-${index}`}
                      role="option"
                      aria-selected={String(option.value) === String(value)}
                      aria-disabled={option.disabled || undefined}
                      className={`tsui-select-option ${index === active || String(option.value) === String(value) ? 'is-active' : ''}`}
                      onMouseEnter={() => setActive(index)}
                      onClick={() => {
                        if (option.disabled) return;
                        choose(option.value === '' ? '' : (option.value as T));
                      }}
                    >
                      {'group' in option && option.group ? <div className="tsui-select-group">{option.group}</div> : null}
                      {option.label}
                    </div>
                  ),
                )}
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
