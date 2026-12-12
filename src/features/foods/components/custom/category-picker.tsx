import { useController } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { FOOD_CATEGORIES } from '@/domain/nutrition';
import { FieldLabel, FilterChip, Text } from '@/shared/ui';

import { categoryVisuals } from '../../model/category-visuals';
import type { CustomFoodFormValues } from '../../model/custom-food.schema';

/** «تصنيف الأكلة»: one category, as wrapping chips. */
export const CategoryPicker = () => {
  const { t } = useTranslation();
  const { field, fieldState } = useController<CustomFoodFormValues, 'category'>({
    name: 'category',
  });

  return (
    <View className="gap-2">
      <FieldLabel label={t('food.form.category')} />
      <View accessibilityRole="radiogroup" className="flex-row flex-wrap gap-2">
        {FOOD_CATEGORIES.map((category) => (
          <FilterChip
            key={category}
            label={t(`categories.${category}`)}
            icon={categoryVisuals[category].icon}
            selected={field.value === category}
            onPress={() => field.onChange(category)}
            testID={`custom-category-${category}`}
          />
        ))}
      </View>
      {fieldState.error ? (
        <Text variant="caption" className="text-danger" accessibilityLiveRegion="polite">
          {t('food.form.errors.category')}
        </Text>
      ) : null}
    </View>
  );
};
