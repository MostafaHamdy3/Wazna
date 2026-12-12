import { useTranslation } from 'react-i18next';
import { Pressable } from 'react-native';

import type { MealTime } from '@/domain/nutrition';
import { Icon } from '@/shared/icons';
import { Text } from '@/shared/ui';

interface AddToMealButtonProps {
  mealTime: MealTime;
  onPress: () => void;
}

/** «+ أضف للفطار» → T2 with the meal time preset. */
export const AddToMealButton = ({ mealTime, onPress }: AddToMealButtonProps) => {
  const { t } = useTranslation();
  const label = t(`today.meals.add.${mealTime}`);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      testID={`meal-add-${mealTime}`}
      className="min-h-11 flex-row items-center justify-center gap-2 rounded-control bg-primary-soft px-4 py-2.5 active:opacity-70">
      <Icon name="plus" size={18} color="primary" />
      {/* Android under-measures this label with the custom font and drops the last word.
          `simple` break strategy + one line makes it measure the full width. */}
      <Text
        variant="body-sm"
        weight="semibold"
        numberOfLines={1}
        textBreakStrategy="simple"
        className="shrink-0 text-primary">
        {label}
      </Text>
    </Pressable>
  );
};
