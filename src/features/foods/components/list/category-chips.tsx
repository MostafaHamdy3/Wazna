import { useTranslation } from 'react-i18next';
import { ScrollView } from 'react-native';

import { FOOD_CATEGORIES, type FoodCategory } from '@/domain/nutrition';
import { FilterChip } from '@/shared/ui';

interface CategoryChipsProps {
  /** null = «الكل». */
  value: FoodCategory | null;
  onChange: (category: FoodCategory | null) => void;
}

/** Horizontally scrolling category filter. Bleeds to the screen edges. */
export const CategoryChips = ({ value, onChange }: CategoryChipsProps) => {
  const { t } = useTranslation();
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      accessibilityLabel={t('foods.categoriesLabel')}
      className="-mx-5"
      contentContainerClassName="gap-2 px-5">
      <FilterChip
        label={t('categories.all')}
        selected={value === null}
        onPress={() => onChange(null)}
        testID="foods-category-all"
      />
      {FOOD_CATEGORIES.map((category) => (
        <FilterChip
          key={category}
          label={t(`categories.${category}`)}
          selected={value === category}
          onPress={() => onChange(category)}
          testID={`foods-category-${category}`}
        />
      ))}
    </ScrollView>
  );
};
