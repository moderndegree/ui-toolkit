import {
  Accordion as SdkAccordion,
  AccordionHeader,
  AccordionItem as SdkAccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@ui-sdk/react/accordion';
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
  return (
    <div className="accordion">
      <SdkAccordion>
        {items.map((item) => (
          <SdkAccordionItem
            key={item.id}
            value={item.id}
            className="accordion__item"
          >
            <AccordionHeader className="accordion__heading">
              <AccordionTrigger className="accordion__header">
                <span aria-hidden="true" className="accordion__chevron">
                  ▸
                </span>
                {item.title}
              </AccordionTrigger>
            </AccordionHeader>
            <AccordionPanel className="accordion__panel">
              {item.content}
            </AccordionPanel>
          </SdkAccordionItem>
        ))}
      </SdkAccordion>
    </div>
  );
}
