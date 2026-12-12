import { useTranslation } from 'react-i18next';

import { SegmentedControl } from '@/shared/ui';

import { FOOD_TABS, type FoodCounts, type FoodTab } from '../../model/food';

interface FoodsTabsProps {
  value: FoodTab;
  onChange: (tab: FoodTab) => void;
  /** Undefined while loading: the labels show without counts. */
  counts: FoodCounts | undefined;
}

/** «الكل (112)» · «المفضلة (3)» · «أكلاتي (1)». */
export const FoodsTabs = ({ value, onChange, counts }: FoodsTabsProps) => {
  const { t } = useTranslation();
  return (
    <SegmentedControl
      accessibilityLabel={t('foods.tabsLabel')}
      value={value}
      onChange={onChange}
      options={FOOD_TABS.map((tab) => ({
        value: tab,
        label: t(`foods.tabs.${tab}`, { count: counts?.[tab] ?? 0 }),
        testID: `foods-tab-${tab}`,
      }))}
    />
  );
};
