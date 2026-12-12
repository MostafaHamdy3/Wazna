import { View } from 'react-native';

import type { FoodCategory, MealTime } from '@/domain/nutrition';

import type { FoodCounts, FoodTab } from '../../model/food';
import { CategoryChips } from './category-chips';
import { FoodsTabs } from './foods-tabs';
import { MealTargetBanner } from './meal-target-banner';

interface FoodsListHeaderProps {
  /** Shown only when T1 sent a meal. */
  meal: { mealTime: MealTime; dayLabel: string } | null;
  onChangeMeal: (mealTime: MealTime) => void;
  tab: FoodTab;
  onTabChange: (tab: FoodTab) => void;
  counts: FoodCounts | undefined;
  category: FoodCategory | null;
  onCategoryChange: (category: FoodCategory | null) => void;
}

/** Scrolls with the list: meal banner, tabs, category chips. */
export const FoodsListHeader = ({
  meal,
  onChangeMeal,
  tab,
  onTabChange,
  counts,
  category,
  onCategoryChange,
}: FoodsListHeaderProps) => {
  return (
    <View className="gap-4 pb-4">
      {meal ? (
        <MealTargetBanner
          mealTime={meal.mealTime}
          dayLabel={meal.dayLabel}
          onChangeMeal={onChangeMeal}
        />
      ) : null}
      <FoodsTabs value={tab} onChange={onTabChange} counts={counts} />
      <CategoryChips value={category} onChange={onCategoryChange} />
    </View>
  );
};
