import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import type { MealTime } from '@/domain/nutrition';
import { formatInt } from '@/shared/lib/format';
import { IconBadge, Text } from '@/shared/ui';

import { mealVisuals } from '../../model/meal-visuals';

interface MealTitleProps {
  mealTime: MealTime;
  subtitle: string;
  kcal: number;
}

/** Icon + meal name + subtitle, kcal at the reading end. Shared by full and empty sections. */
export const MealTitle = ({ mealTime, subtitle, kcal }: MealTitleProps) => {
  const { t } = useTranslation();
  const { icon, tone } = mealVisuals[mealTime];

  return (
    <View className="flex-row items-center gap-3">
      <IconBadge icon={icon} tone={tone} shape="square" />
      <View className="flex-1">
        <Text variant="h3" accessibilityRole="header">
          {t(`mealTimes.${mealTime}`)}
        </Text>
        <Text variant="caption" className="text-muted">
          {subtitle}
        </Text>
      </View>
      <Text variant="body" weight="semibold" className="text-end">
        {formatInt(kcal)} {t('units.kcal')}
      </Text>
    </View>
  );
};
