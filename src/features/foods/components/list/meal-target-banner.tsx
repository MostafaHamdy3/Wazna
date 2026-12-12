import { useTranslation } from 'react-i18next';
import { Pressable, View } from 'react-native';

import { MEAL_TIMES, type MealTime } from '@/domain/nutrition';
import { mealVisuals } from '@/features/food-log';
import { useToggle } from '@/shared/hooks/use-toggle';
import { Card, FilterChip, IconBadge, Text } from '@/shared/ui';

interface MealTargetBannerProps {
  mealTime: MealTime;
  /** «النهاردة» or «27 نوفمبر». */
  dayLabel: string;
  onChangeMeal: (mealTime: MealTime) => void;
}

/** «هتضيف لـ: الغداء (النهاردة)» with «تغيير الوجبة», which opens inline meal chips. */
export const MealTargetBanner = ({ mealTime, dayLabel, onChangeMeal }: MealTargetBannerProps) => {
  const { t } = useTranslation();
  const picker = useToggle();
  const { icon, tone } = mealVisuals[mealTime];

  return (
    <Card tone="primary" className="gap-3" testID="foods-meal-banner">
      <View className="flex-row items-center gap-3">
        <IconBadge icon={icon} tone={tone} />
        <View className="flex-1">
          <Text variant="caption" className="text-muted">
            {t('foods.addingTo')}
          </Text>
          <Text variant="body" weight="semibold">
            {t('foods.addingToMeal', { meal: t(`mealTimes.${mealTime}`), day: dayLabel })}
          </Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ expanded: picker.on }}
          onPress={picker.toggle}
          testID="foods-change-meal"
          className="min-h-11 justify-center rounded-chip border border-primary/30 bg-surface px-4 active:opacity-70">
          <Text variant="body-sm" weight="semibold" className="text-primary">
            {t('foods.changeMeal')}
          </Text>
        </Pressable>
      </View>
      {picker.on ? (
        <View
          accessibilityLabel={t('foods.mealPickerLabel')}
          className="flex-row flex-wrap gap-2">
          {MEAL_TIMES.map((meal) => (
            <FilterChip
              key={meal}
              label={t(`mealTimes.${meal}`)}
              icon={mealVisuals[meal].icon}
              selected={meal === mealTime}
              onPress={() => {
                onChangeMeal(meal);
                picker.toggle();
              }}
              testID={`foods-meal-${meal}`}
            />
          ))}
        </View>
      ) : null}
    </Card>
  );
};
