import { TabList, TabSlot, TabTrigger, Tabs } from 'expo-router/ui';
import { useTranslation } from 'react-i18next';

import type { IconName } from '@/shared/icons';
import { GlassTabBar, TabBarItem } from '@/shared/ui';

type TabKey = 'today' | 'foods' | 'progress' | 'profile';

/** Tab order follows the reading direction: اليوم first (right in Arabic). */
const tabs = [
  { name: 'index', href: '/', key: 'today', icon: 'home' },
  { name: 'foods', href: '/foods', key: 'foods', icon: 'utensils' },
  { name: 'progress', href: '/progress', key: 'progress', icon: 'chart-line' },
  { name: 'profile', href: '/profile', key: 'profile', icon: 'user' },
] as const satisfies readonly { name: string; href: string; key: TabKey; icon: IconName }[];

const TabsLayout = () => {
  const { t } = useTranslation();

  return (
    <Tabs>
      <TabSlot />
      <TabList asChild>
        <GlassTabBar>
          {tabs.map((tab) => (
            <TabTrigger key={tab.name} name={tab.name} href={tab.href} asChild>
              <TabBarItem
                icon={tab.icon}
                label={t(`common.tabs.${tab.key}`)}
                testID={`tab-${tab.key}`}
              />
            </TabTrigger>
          ))}
        </GlassTabBar>
      </TabList>
    </Tabs>
  );
};

export default TabsLayout;
