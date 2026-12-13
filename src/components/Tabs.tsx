import {
  Tabs as SdkTabs,
  TabsList,
  TabsPanel,
  TabsTab,
} from '@ui-sdk/react/tabs';
import type { ReactNode } from 'react';

export interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
}

export interface TabsProps {
  tabs: TabItem[];
}

export function Tabs({ tabs }: TabsProps) {
  return (
    <div className="tabs">
      <SdkTabs defaultValue={tabs[0]?.id ?? null}>
        <TabsList aria-label="Panels" className="tabs__list">
          {tabs.map((tab) => (
            <TabsTab key={tab.id} value={tab.id} className="tabs__tab">
              {tab.label}
            </TabsTab>
          ))}
        </TabsList>
        {tabs.map((tab) => (
          <TabsPanel key={tab.id} value={tab.id} className="tabs__panel">
            {tab.content}
          </TabsPanel>
        ))}
      </SdkTabs>
    </div>
  );
}
