import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { SourceBadge } from '@/features/food-search';
import type { Language } from '@/shared/i18n';
import { Chip, IconBadge, Text } from '@/shared/ui';

import { categoryVisuals } from '../../model/category-visuals';
import type { Food } from '../../model/food';
import { foodName } from '../../model/food-display';
import { onlineSourceOf } from '../../model/online-food-mapping';
import { OnlineFoodNote } from './online-food-note';

interface FoodHeroProps {
  food: Food;
  language: Language;
}

/**
 * S1 top: category icon, name (h1), category chip (or source badge for online foods),
 * «قيمة تقريبية» + its note, and the online-data note.
 */
export const FoodHero = ({ food, language }: FoodHeroProps) => {
  const { t } = useTranslation();
  const visuals = categoryVisuals[food.category];
  const onlineSource = onlineSourceOf(food.source);

  return (
    <View className="gap-3">
      <View className="flex-row items-center gap-4">
        <IconBadge icon={visuals.icon} tone={visuals.tone} shape="square" size="xl" />
        <Text variant="h1" accessibilityRole="header" className="flex-1">
          {foodName(food, language)}
        </Text>
      </View>
      <View className="flex-row flex-wrap gap-2">
        {onlineSource ? (
          <SourceBadge source={onlineSource} />
        ) : (
          <Chip label={t(`categories.${food.category}`)} tone="primary" />
        )}
        {food.isEstimate ? (
          <Chip label={t('food.details.estimate')} tone="warning" icon="info" variant="outline" />
        ) : null}
      </View>
      {food.isEstimate ? (
        <Text variant="body-sm" className="text-muted">
          {t('food.details.estimateNote')}
        </Text>
      ) : null}
      {onlineSource ? <OnlineFoodNote per100g={food.per100g} /> : null}
    </View>
  );
};
