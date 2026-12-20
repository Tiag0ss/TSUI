import { useEffect, useRef, type ReactNode } from 'react';

const FOCUSABLE =
  'a[href], button:not(:disabled), textarea:not(:disabled), input:not(:disabled), select:not(:disabled), [tabindex]:not([tabindex="-1"])';

export function FocusTrap({
  children,
  trapped = true,
  onEscape,
}: {
  children: ReactNode;
  trapped?: boolean;
  onEscape?: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!trapped) return;
    const root = ref.current;
    if (!root) return;
    const nodes = () => Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((node) => node.tabIndex !== -1);
    const initial = root.querySelector<HTMLElement>('[data-autofocus]') ?? nodes()[0] ?? root;
    initial.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onEscape?.();
      if (event.key !== 'Tab') return;
      const list = nodes();
      if (!list.length) {
        event.preventDefault();
        root.focus();
        return;
      }
      const first = list[0]!;
      const last = list[list.length - 1]!;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    root.addEventListener('keydown', onKey);
    return () => root.removeEventListener('keydown', onKey);
  }, [onEscape, trapped]);

  return (
    <div ref={ref} className="tsui-focus-trap" tabIndex={-1}>
      {children}
    </div>
  );
}
