import { forwardRef, useEffect, useRef, type TextareaHTMLAttributes } from 'react';
import { cx } from '../lib/cx';

export type TextAreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  invalid?: boolean;
  autoResize?: boolean;
};

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
  { invalid, autoResize, className, onChange, ...rest },
  ref
) {
  const innerRef = useRef<HTMLTextAreaElement | null>(null);

  const setRefs = (node: HTMLTextAreaElement | null) => {
    innerRef.current = node;
    if (typeof ref === 'function') ref(node);
    else if (ref) ref.current = node;
  };

  const resize = () => {
    const el = innerRef.current;
    if (!el || !autoResize) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  };

  useEffect(() => {
    resize();
  }, [autoResize, rest.value]);

  return (
    <textarea
      ref={setRefs}
      className={cx('tsui-textarea', className)}
      aria-invalid={invalid || undefined}
      onChange={(event) => {
        onChange?.(event);
        resize();
      }}
      {...rest}
    />
  );
});
