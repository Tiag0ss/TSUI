import { createContext, useContext, useId, type ReactNode } from 'react';
import { Label } from './Label';

export type FieldControl = {
  id: string;
  describedBy?: string;
  invalid?: boolean;
};

const FieldContext = createContext<FieldControl | null>(null);

export function useFieldControl() {
  return useContext(FieldContext);
}

export function Field({
  label,
  htmlFor,
  required,
  hint,
  error,
  children,
}: {
  label: ReactNode;
  htmlFor?: string;
  required?: boolean;
  hint?: ReactNode;
  error?: ReactNode;
  children: ReactNode;
}) {
  const generatedId = useId();
  const id = htmlFor ?? generatedId;
  const hintId = hint && !error ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <FieldContext.Provider value={{ id, describedBy, invalid: Boolean(error) }}>
      <div className="tsui-field">
        <Label htmlFor={id} required={required}>
          {label}
        </Label>
        {children}
        {hint && !error ? (
          <div id={hintId} className="tsui-hint">
            {hint}
          </div>
        ) : null}
        {error ? (
          <div id={errorId} className="tsui-error" role="alert">
            {error}
          </div>
        ) : null}
      </div>
    </FieldContext.Provider>
  );
}
