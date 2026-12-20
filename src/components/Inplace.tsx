import { useEffect, useRef, useState, type FocusEvent, type KeyboardEvent, type ReactNode } from 'react';

function focusEditor(root: HTMLElement | null) {
  const editor = root?.querySelector<HTMLElement>('input, textarea, select, button, [tabindex]:not([tabindex="-1"])');
  editor?.focus();
  if (editor instanceof HTMLInputElement || editor instanceof HTMLTextAreaElement) editor.select();
}

export function Inplace({
  display,
  children,
  open,
  defaultOpen = false,
  onOpenChange,
  disabled = false,
}: {
  display: ReactNode;
  children: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
}) {
  const [internal, setInternal] = useState(defaultOpen);
  const current = open ?? internal;
  const rootRef = useRef<HTMLDivElement>(null);
  const displayRef = useRef<HTMLButtonElement>(null);
  const setOpen = (next: boolean) => {
    if (disabled) return;
    if (open == null) setInternal(next);
    onOpenChange?.(next);
  };

  useEffect(() => {
    if (current) focusEditor(rootRef.current);
  }, [current]);

  useEffect(() => {
    if (!current) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [current, disabled, open]);

  const close = (restoreFocus: boolean) => {
    setOpen(false);
    if (restoreFocus) queueMicrotask(() => displayRef.current?.focus());
  };

  const onBlur = (event: FocusEvent<HTMLDivElement>) => {
    const next = event.relatedTarget as Node | null;
    if (next && event.currentTarget.contains(next)) return;
    setOpen(false);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!current) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      close(true);
      return;
    }
    if (event.key === 'Enter' && event.target instanceof HTMLInputElement) {
      event.preventDefault();
      close(true);
    }
  };

  return (
    <div ref={rootRef} className="tsui-inplace" onBlur={onBlur} onKeyDown={onKeyDown}>
      {current ? (
        <div className="tsui-inplace-content">{children}</div>
      ) : (
        <button ref={displayRef} type="button" className="tsui-inplace-display" disabled={disabled} onClick={() => setOpen(true)}>
          {display}
        </button>
      )}
    </div>
  );
}
