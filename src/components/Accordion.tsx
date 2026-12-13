import { useState } from 'react';
import type { ReactNode } from 'react';

export interface AccordionItem {
  id: string;
  title: string;
  content: ReactNode;
}

export interface AccordionProps {
  items: AccordionItem[];
}

export function Accordion({ items }: AccordionProps) {
  const [openIds, setOpenIds] = useState<ReadonlySet<string>>(new Set());

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="accordion">
      {items.map((item) => {
        const expanded = openIds.has(item.id);
        return (
          <div key={item.id} className="accordion__item">
            <h3 className="accordion__heading">
              <button
                type="button"
                id={`acc-header-${item.id}`}
                className="accordion__header"
                aria-expanded={expanded}
                aria-controls={`acc-panel-${item.id}`}
                onClick={() => toggle(item.id)}
              >
                <span aria-hidden="true" className="accordion__chevron">
                  {expanded ? '▾' : '▸'}
                </span>
                {item.title}
              </button>
            </h3>
            {expanded ? (
              <div
                id={`acc-panel-${item.id}`}
                role="region"
                aria-labelledby={`acc-header-${item.id}`}
                className="accordion__panel"
              >
                {item.content}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}