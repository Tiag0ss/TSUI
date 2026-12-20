import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

export type ToastTone = 'info' | 'success' | 'error';

type ToastItem = {
  id: number;
  message: string;
  tone: ToastTone;
  title?: string;
};

type ToastContextValue = {
  showToast: (toast: { message: string; tone?: ToastTone; title?: string }) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const removeToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback(
    (toast: { message: string; tone?: ToastTone; title?: string }) => {
      const id = Date.now() + Math.floor(Math.random() * 1000);
      setToasts((prev) => [...prev, { id, message: toast.message, tone: toast.tone ?? 'info', title: toast.title }]);
      window.setTimeout(() => removeToast(id), toast.tone === 'error' ? 5500 : 3500);
    },
    [removeToast]
  );

  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="tsui-toast-stack" aria-live="polite">
        {toasts.map((toast) => (
          <div key={toast.id} className={`tsui-toast tsui-toast-${toast.tone}`}>
            {toast.title ? <strong>{toast.title}</strong> : null}
            <div>{toast.message}</div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}
