import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { macroSplit, type Macros } from '@/domain/nutrition';
import { formatInt, formatOneDecimal } from '@/shared/lib/format';
import { Card, IconBadge, StackedBar, Text } from '@/shared/ui';

import { MacroTile } from './macro-tile';

interface NutritionCardProps {
  macros: Macros;
}

/** Live nutrition for the chosen amount: kcal, three macro tiles and the calorie split bar. */
export const NutritionCard = ({ macros }: NutritionCardProps) => {
  const { t } = useTranslation();
  const split = macroSplit(macros);
  const g = t('units.g');
  const splitText = t('food.details.split', { ...split });

  return (
    <Card tone="kcal" className="gap-4" testID="food-nutrition">
      <View className="flex-row items-center justify-between gap-3">
        <View className="flex-1 gap-1">
          <Text variant="body-sm" weight="semibold" className="text-kcal">
            {t('food.details.nutritionTitle')}
          </Text>
          <Text variant="display" accessibilityLiveRegion="polite" testID="food-kcal">
            {formatInt(macros.kcal)}{' '}
            <Text variant="h3" className="text-kcal">
              {t('food.details.kcalUnit')}
            </Text>
          </Text>
        </View>
        <IconBadge icon="flame" tone="kcal" size="lg" />
      </View>
      <View className="flex-row gap-2">
        <MacroTile
          label={t('food.details.protein')}
          value={formatOneDecimal(macros.protein)}
          unit={g}
          tone="protein"
        />
        <MacroTile
          label={t('food.details.carbs')}
          value={formatOneDecimal(macros.carbs)}
          unit={g}
          tone="carbs"
        />
        <MacroTile
          label={t('food.details.fat')}
          value={formatOneDecimal(macros.fat)}
          unit={g}
          tone="fat"
        />
      </View>
      <View className="gap-2">
        <View className="flex-row flex-wrap justify-between gap-1">
          <Text variant="caption" className="text-muted">
            {t('food.details.splitLabel')}
          </Text>
          <Text variant="caption">{splitText}</Text>
        </View>
        <StackedBar
          accessibilityLabel={splitText}
          segments={[
            { percent: split.protein, tone: 'protein' },
            { percent: split.carbs, tone: 'carbs' },
            { percent: split.fat, tone: 'fat' },
          ]}
        />
      </View>
    </Card>
  );
};
