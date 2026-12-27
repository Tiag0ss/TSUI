import { useId, useMemo, useState, type KeyboardEvent } from 'react';
import { ClickAwayListener } from './ClickAwayListener';
import { TextBox } from './TextBox';
import { useFieldControl } from './Field';

export type AutocompleteOption = {
  value: string;
  label: string;
};

export function Autocomplete({
  id,
  value,
  onChange,
  options,
  placeholder = 'Search',
  freeSolo = false,
  disabled = false,
  emptyLabel = 'No matches',
}: {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  options: AutocompleteOption[];
  placeholder?: string;
  freeSolo?: boolean;
  disabled?: boolean;
  emptyLabel?: string;
}) {
  const field = useFieldControl();
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const filtered = useMemo(() => {
    const query = value.toLowerCase();
    return options.filter((option) => option.label.toLowerCase().includes(query) || option.value.toLowerCase().includes(query));
  }, [options, value]);

  const pick = (option: AutocompleteOption) => {
    onChange(freeSolo ? option.label : option.value);
    setOpen(false);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setOpen(true);
      setActive((index) => Math.min(filtered.length - 1, index + 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setOpen(true);
      setActive((index) => Math.max(0, index - 1));
    } else if (event.key === 'Enter' && open && filtered[active]) {
      event.preventDefault();
      pick(filtered[active]!);
    } else if (event.key === 'Escape') {
      setOpen(false);
    }
  };

  return (
    <ClickAwayListener onClickAway={() => setOpen(false)}>
      <div className="tsui-autocomplete">
        <TextBox
          id={id ?? field?.id}
          value={value}
          placeholder={placeholder}
          disabled={disabled}
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={open && filtered[active] ? `${listId}-${filtered[active]!.value}` : undefined}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          onChange={(event) => {
            onChange(event.target.value);
            setOpen(true);
            setActive(0);
          }}
        />
        {open && (filtered.length > 0 || !freeSolo) ? (
          <div id={listId} className="tsui-select-menu tsui-autocomplete-menu" role="listbox">
            {filtered.length === 0 ? <div className="tsui-select-option">{emptyLabel}</div> : null}
            {filtered.map((option, index) => (
              <button
                key={option.value}
                id={`${listId}-${option.value}`}
                type="button"
                role="option"
                aria-selected={index === active}
                className={`tsui-select-option ${index === active ? 'is-active' : ''}`}
                onClick={() => pick(option)}
              >
                {option.label}
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </ClickAwayListener>
  );
}
