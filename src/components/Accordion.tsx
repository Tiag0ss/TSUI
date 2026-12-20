import { useState, type ReactNode } from 'react';

export type AccordionItem = {
  id: string;
  title: ReactNode;
  content: ReactNode;
  disabled?: boolean;
};

export function Accordion({
  items,
  defaultExpanded,
  exclusive = true,
}: {
  items: AccordionItem[];
  defaultExpanded?: string[];
  exclusive?: boolean;
}) {
  const [expanded, setExpanded] = useState<string[]>(defaultExpanded ?? []);

  const toggle = (id: string) => {
    setExpanded((current) => {
      const open = current.includes(id);
      if (exclusive) return open ? [] : [id];
      return open ? current.filter((item) => item !== id) : [...current, id];
    });
  };

  return (
    <div className="tsui-accordion">
      {items.map((item) => {
        const open = expanded.includes(item.id);
        return (
          <div key={item.id} className={`tsui-accordion-item ${open ? 'is-open' : ''}`}>
            <button
              type="button"
              className="tsui-accordion-summary"
              aria-expanded={open}
              disabled={item.disabled}
              onClick={() => toggle(item.id)}
            >
              <span>{item.title}</span>
              <span aria-hidden>{open ? '−' : '+'}</span>
            </button>
            {open ? <div className="tsui-accordion-details">{item.content}</div> : null}
          </div>
        );
      })}
    </div>
  );
}
