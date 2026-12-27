import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { Icon } from './Icon';
import { IconButton } from './IconButton';

export type SearchSuggestion = {
  id: string;
  title: string;
  group?: string;
  description?: string;
};

export type SearchScope = {
  id: string;
  label: string;
};

export function Search({
  value,
  onChange,
  onSearch,
  onSelect,
  suggestions = [],
  scopes,
  scope,
  onScopeChange,
  placeholder = 'Search',
  showMoreLabel = 'Show more',
  scopeLabel = 'Search scope',
  maxSuggestions = 5,
  onShowMore,
  id,
}: {
  value: string;
  onChange: (value: string) => void;
  onSearch?: (value: string) => void;
  onSelect?: (item: SearchSuggestion) => void;
  suggestions?: SearchSuggestion[];
  scopes?: SearchScope[];
  scope?: string;
  onScopeChange?: (scope: string) => void;
  placeholder?: string;
  showMoreLabel?: string;
  scopeLabel?: string;
  maxSuggestions?: number;
  onShowMore?: () => void;
  id?: string;
}) {
  const [open, setOpen] = useState(false);
  const [menuStyle, setMenuStyle] = useState<CSSProperties>({});
  const rootRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const filtered = useMemo(() => {
    const needle = value.trim().toLowerCase();
    if (!needle) return suggestions;
    return suggestions.filter(
      (item) =>
        item.title.toLowerCase().includes(needle) || (item.description ?? '').toLowerCase().includes(needle)
    );
  }, [suggestions, value]);
  const visible = filtered.slice(0, maxSuggestions);
  const hasMore = filtered.length > maxSuggestions;
  const showMenu = open && (visible.length > 0 || hasMore);

  useEffect(() => {
    if (!showMenu) return;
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
  }, [showMenu]);

  useEffect(() => {
    const onPointer = (event: MouseEvent) => {
      const target = event.target as Node;
      if (!rootRef.current?.contains(target) && !menuRef.current?.contains(target)) setOpen(false);
    };
    document.addEventListener('mousedown', onPointer);
    return () => document.removeEventListener('mousedown', onPointer);
  }, []);

  return (
    <div className="tsui-search" ref={rootRef}>
      {scopes && scopes.length > 0 ? (
        <select
          className="tsui-search-scope"
          value={scope ?? scopes[0]?.id}
          aria-label={scopeLabel}
          onChange={(event) => onScopeChange?.(event.target.value)}
        >
          {scopes.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>
      ) : null}
      <div className="tsui-search-field">
        <Icon name="search" />
        <input
          id={id}
          value={value}
          placeholder={placeholder}
          onFocus={() => setOpen(true)}
          onChange={(event) => {
            onChange(event.target.value);
            setOpen(true);
          }}
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              onSearch?.(value);
              setOpen(false);
            }
            if (event.key === 'Escape') setOpen(false);
          }}
        />
        {value ? (
          <IconButton
            label="Clear search"
            icon={<Icon name="x" />}
            onClick={() => {
              onChange('');
              setOpen(false);
            }}
          />
        ) : null}
      </div>
      {showMenu && typeof document !== 'undefined'
        ? createPortal(
            <div className="tsui-search-menu" role="listbox" ref={menuRef} style={menuStyle}>
              {visible.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => {
                    onSelect?.(item);
                    onChange(item.title);
                    setOpen(false);
                  }}
                >
                  <strong>{item.title}</strong>
                  {item.description ? <span>{item.description}</span> : null}
                </button>
              ))}
              {hasMore ? (
                <button
                  type="button"
                  className="tsui-search-more"
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => onShowMore?.()}
                >
                  {showMoreLabel}
                </button>
              ) : null}
            </div>,
            document.body
          )
        : null}
    </div>
  );
}
