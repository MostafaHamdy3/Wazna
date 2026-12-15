import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { MEAL_TIMES, type MealTime } from '@/domain/nutrition';
import { Icon } from '@/shared/icons';
import { PressableScale, Text } from '@/shared/ui';

import { mealVisuals } from '../../model/meal-visuals';

interface MealPickerProps {
  /** «هيتسجل في أنهي وجبة؟» (S1) or «غيّر الوجبة» (S4). */
  title: string;
  value: MealTime;
  onChange: (mealTime: MealTime) => void;
}

/** Meal choice (S1, S4): four compact radio tiles. */
export const MealPicker = ({ title, value, onChange }: MealPickerProps) => {
  const { t } = useTranslation();
  return (
    <View className="gap-3">
      <Text variant="h3">{title}</Text>
      <View accessibilityRole="radiogroup" className="flex-row gap-2">
        {MEAL_TIMES.map((meal) => {
          const selected = meal === value;
          return (
            <PressableScale
              key={meal}
              accessibilityRole="radio"
              accessibilityState={{ checked: selected, selected }}
              accessibilityLabel={t(`mealTimes.${meal}`)}
              onPress={() => onChange(meal)}
              testID={`food-meal-${meal}`}
              className={`min-h-18 flex-1 items-center justify-center gap-1 rounded-control border-2 px-1 py-3 active:opacity-80 ${
                selected ? 'border-primary bg-primary-soft' : 'border-border bg-surface'
              }`}>
              <Icon
                name={mealVisuals[meal].icon}
                size={22}
                color={selected ? 'primary' : 'muted'}
              />
              <Text
                variant="caption"
                numberOfLines={1}
                className={selected ? 'text-primary' : 'text-foreground'}>
                {t(`mealTimes.${meal}`)}
              </Text>
            </PressableScale>
          );
        })}
      </View>
    </View>
  );
};
