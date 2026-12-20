import { useMemo, useState } from 'react';
import { Chip } from './Chip';

export function MultiInput({
  tokens,
  onTokensChange,
  suggestions = [],
  placeholder = 'Add value',
  disabled = false,
}: {
  tokens: string[];
  onTokensChange: (tokens: string[]) => void;
  suggestions?: string[];
  placeholder?: string;
  disabled?: boolean;
}) {
  const [draft, setDraft] = useState('');
  const matches = useMemo(() => {
    const needle = draft.trim().toLowerCase();
    if (!needle) return [];
    return suggestions.filter((item) => item.toLowerCase().includes(needle) && !tokens.includes(item)).slice(0, 6);
  }, [draft, suggestions, tokens]);

  const add = (value: string) => {
    const next = value.trim();
    if (!next || tokens.includes(next)) {
      setDraft('');
      return;
    }
    onTokensChange([...tokens, next]);
    setDraft('');
  };

  return (
    <div className={`tsui-multi-input${disabled ? ' is-disabled' : ''}`}>
      <div className="tsui-multi-input-tokens">
        {tokens.map((token) => (
          <Chip key={token} label={token} onDelete={disabled ? undefined : () => onTokensChange(tokens.filter((item) => item !== token))} />
        ))}
        <input
          value={draft}
          disabled={disabled}
          placeholder={tokens.length === 0 ? placeholder : ''}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ',') {
              event.preventDefault();
              add(draft);
            }
            if (event.key === 'Backspace' && !draft && tokens.length > 0) {
              onTokensChange(tokens.slice(0, -1));
            }
          }}
          onBlur={() => add(draft)}
        />
      </div>
      {matches.length > 0 ? (
        <ul className="tsui-multi-input-suggest">
          {matches.map((item) => (
            <li key={item}>
              <button type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => add(item)}>
                {item}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

export function Tokenizer({
  tokens,
  onTokensChange,
  placeholder,
}: {
  tokens: string[];
  onTokensChange: (tokens: string[]) => void;
  placeholder?: string;
}) {
  return <MultiInput tokens={tokens} onTokensChange={onTokensChange} placeholder={placeholder} />;
}
