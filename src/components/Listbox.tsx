import { useMemo, useState } from 'react';
import { cx } from '../lib/cx';
import { TextBox } from './TextBox';

export type ListboxOption = {
  value: string;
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
}: {
  options: ListboxOption[];
  value: string | string[];
  onChange: (value: string | string[]) => void;
  multiple?: boolean;
  filter?: boolean;
  emptyLabel?: string;
}) {
  const [query, setQuery] = useState('');
  const selected = Array.isArray(value) ? value : value ? [value] : [];
  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return needle ? options.filter((option) => option.label.toLowerCase().includes(needle)) : options;
  }, [options, query]);

  const toggle = (next: string) => {
    if (!multiple) {
      onChange(next);
      return;
    }
    onChange(selected.includes(next) ? selected.filter((item) => item !== next) : [...selected, next]);
  };

  return (
    <div className="tsui-listbox">
      {filter ? <TextBox value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Filter" /> : null}
      <ul className="tsui-listbox-list" role="listbox" aria-multiselectable={multiple || undefined}>
        {visible.length === 0 ? <li className="tsui-listbox-empty">{emptyLabel}</li> : null}
        {visible.map((option) => {
          const active = selected.includes(option.value);
          return (
            <li key={option.value}>
              <button
                type="button"
                role="option"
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
