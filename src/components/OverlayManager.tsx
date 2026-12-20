import { useEffect, useState, type ReactNode } from 'react';

type OverlayEntry<P> = { id: string; props: P };

export function createOverlayManager<P extends object>(
  render: (props: P & { open: boolean; onClose: () => void }) => ReactNode,
) {
  let entries: OverlayEntry<P>[] = [];
  const listeners = new Set<() => void>();
  const emit = () => listeners.forEach((listener) => listener());

  const api = {
    open(props: P, id = `overlay-${Date.now()}-${Math.random().toString(16).slice(2)}`) {
      entries = [...entries.filter((entry) => entry.id !== id), { id, props }];
      emit();
      return id;
    },
    close(id?: string) {
      entries = id ? entries.filter((entry) => entry.id !== id) : [];
      emit();
    },
    update(id: string, props: Partial<P>) {
      entries = entries.map((entry) => (entry.id === id ? { ...entry, props: { ...entry.props, ...props } } : entry));
      emit();
    },
    Viewport() {
      const [, setTick] = useState(0);
      useEffect(() => {
        const listener = () => setTick((value) => value + 1);
        listeners.add(listener);
        return () => {
          listeners.delete(listener);
        };
      }, []);
      return (
        <>
          {entries.map((entry) => (
            <div key={entry.id}>{render({ ...entry.props, open: true, onClose: () => api.close(entry.id) })}</div>
          ))}
        </>
      );
    },
  };

  return api;
}
