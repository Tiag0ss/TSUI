import { useMemo, useState, type KeyboardEvent } from 'react';
import { cx } from '../lib/cx';
import { TextBox } from './TextBox';
import { useFieldControl } from './Field';

export type ListboxOption = {
  value: string | number;
  label: string;
  disabled?: boolean;
};

export function Listbox({
  options,
  value,
  onChange,
  multiple = false,
  filter = false,
  emptyLabel = 'No matches',
  filterPlaceholder = 'Filter',
}: {
  options: ListboxOption[];
  value: string | number | Array<string | number>;
  onChange: (value: string | number | Array<string | number>) => void;
  multiple?: boolean;
  filter?: boolean;
  emptyLabel?: string;
  filterPlaceholder?: string;
}) {
  const field = useFieldControl();
  const [query, setQuery] = useState('');
  const selected = Array.isArray(value) ? value : value === '' || value == null ? [] : [value];
  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return needle ? options.filter((option) => option.label.toLowerCase().includes(needle)) : options;
  }, [options, query]);

  const isSelected = (next: string | number) => selected.some((item) => String(item) === String(next));

  const toggle = (next: string | number) => {
    if (!multiple) {
      onChange(next);
      return;
    }
    onChange(isSelected(next) ? selected.filter((item) => String(item) !== String(next)) : [...selected, next]);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    const enabled = visible.filter((option) => !option.disabled);
    if (!enabled.length) return;
    const current = enabled.findIndex((option) => isSelected(option.value));
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp' || event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      const delta = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0;
      const index =
        event.key === 'Home' ? 0 : event.key === 'End' ? enabled.length - 1 : Math.max(0, Math.min(enabled.length - 1, (current < 0 ? 0 : current) + delta));
      const next = enabled[index];
      if (next && !multiple) onChange(next.value);
      event.currentTarget.querySelector<HTMLElement>(`[data-value="${CSS.escape(String(next?.value ?? ''))}"]`)?.focus();
    }
  };

  return (
    <div className="tsui-listbox">
      {filter ? <TextBox value={query} onChange={(event) => setQuery(event.target.value)} placeholder={filterPlaceholder} /> : null}
      <ul
        className="tsui-listbox-list"
        role="listbox"
        id={field?.id}
        aria-multiselectable={multiple || undefined}
        aria-describedby={field?.describedBy}
        tabIndex={0}
        onKeyDown={onKeyDown}
      >
        {visible.length === 0 ? <li className="tsui-listbox-empty">{emptyLabel}</li> : null}
        {visible.map((option) => {
          const active = isSelected(option.value);
          return (
            <li key={String(option.value)}>
              <button
                type="button"
                role="option"
                data-value={String(option.value)}
                aria-selected={active}
                disabled={option.disabled}
                className={cx('tsui-listbox-option', active && 'is-selected')}
                onClick={() => toggle(option.value)}
              >
                {option.label}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
