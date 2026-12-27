import { useId, useLayoutEffect, useRef, useState, type FocusEvent, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import { Label } from './Label';

function isIgnoredInput(field: HTMLInputElement) {
  return field.type === 'hidden' || field.type === 'checkbox' || field.type === 'radio' || field.type === 'button' || field.type === 'submit';
}

function controlIsFilled(root: HTMLElement) {
  if (root.querySelector('[data-filled="true"], .tsui-chip')) return true;

  const fields = root.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>('input, textarea, select');
  for (const field of fields) {
    if (field instanceof HTMLInputElement && isIgnoredInput(field)) continue;
    if (field.value !== '') return true;
  }

  return false;
}

function firstControl(root: HTMLElement) {
  return (
    root.querySelector<HTMLElement>(
      'input:not([type="hidden"]):not([type="checkbox"]):not([type="radio"]), textarea, select, [role="combobox"]',
    ) ?? root.querySelector<HTMLElement>('button')
  );
}

export function FloatLabel({
  label,
  htmlFor,
  variant = 'over',
  children,
}: {
  label: ReactNode;
  htmlFor?: string;
  variant?: 'over' | 'in' | 'on';
  children: ReactNode;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const generatedId = useId();
  const controlId = htmlFor ?? generatedId;
  const [filled, setFilled] = useState(false);
  const [focused, setFocused] = useState(false);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const sync = () => {
      const control = firstControl(root);
      if (control && !control.id) control.id = controlId;
      setFilled(controlIsFilled(root));
    };

    sync();
    root.addEventListener('input', sync);
    root.addEventListener('change', sync);
    const observer = new MutationObserver(sync);
    observer.observe(root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['data-filled', 'value'] });
    return () => {
      root.removeEventListener('input', sync);
      root.removeEventListener('change', sync);
      observer.disconnect();
    };
  });

  const onBlurCapture = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
  };

  return (
    <div
      ref={rootRef}
      className={cx('tsui-float-label', `is-${variant}`, filled && 'is-filled', focused && 'is-focused')}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={onBlurCapture}
    >
      {children}
      <Label htmlFor={controlId}>{label}</Label>
    </div>
  );
}

export function InsetLabel({
  label,
  htmlFor,
  children,
}: {
  label: ReactNode;
  htmlFor?: string;
  children: ReactNode;
}) {
  return (
    <div className="tsui-inset-label">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
    </div>
  );
}
