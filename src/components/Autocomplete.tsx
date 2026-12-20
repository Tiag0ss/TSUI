import { useMemo, useState } from 'react';
import { ClickAwayListener } from './ClickAwayListener';
import { TextBox } from './TextBox';

export type AutocompleteOption = {
  value: string;
  label: string;
};

export function Autocomplete({
  value,
  onChange,
  options,
  placeholder = 'Search',
  freeSolo = false,
  disabled = false,
}: {
  value: string;
  onChange: (value: string) => void;
  options: AutocompleteOption[];
  placeholder?: string;
  freeSolo?: boolean;
  disabled?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const filtered = useMemo(() => {
    const query = value.toLowerCase();
    return options.filter((option) => option.label.toLowerCase().includes(query) || option.value.toLowerCase().includes(query));
  }, [options, value]);

  return (
    <ClickAwayListener onClickAway={() => setOpen(false)}>
      <div className="tsui-autocomplete">
        <TextBox
          value={value}
          placeholder={placeholder}
          disabled={disabled}
          onFocus={() => setOpen(true)}
          onChange={(event) => {
            onChange(event.target.value);
            setOpen(true);
          }}
        />
        {open && (filtered.length > 0 || !freeSolo) ? (
          <div className="tsui-select-menu tsui-autocomplete-menu" role="listbox">
            {filtered.length === 0 ? <div className="tsui-select-option">No matches</div> : null}
            {filtered.map((option) => (
              <button
                key={option.value}
                type="button"
                className="tsui-select-option"
                onClick={() => {
                  onChange(freeSolo ? option.label : option.value);
                  setOpen(false);
                }}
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
