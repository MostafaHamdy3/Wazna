import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Chip, IconBadge, PressableScale, Text } from '@/shared/ui';

import { useFoodRow } from '../../hooks/use-food-row';
import type { Food } from '../../model/food';
import { FavoriteButton } from '../favorite-button';

interface FoodListItemProps {
  food: Food;
  onPress: (food: Food) => void;
  onToggleFavorite: (food: Food, favorite: boolean) => void;
}

/** One food in T2: category icon, name (+ «تقريبي»), serving, kcal + protein, heart. */
export const FoodListItem = ({ food, onPress, onToggleFavorite }: FoodListItemProps) => {
  const { t } = useTranslation();
  const row = useFoodRow(food);

  return (
    <View className="flex-row items-center gap-3 rounded-card border border-border bg-surface p-4">
      <PressableScale
        accessibilityRole="button"
        accessibilityLabel={`${row.name}, ${row.serving}, ${row.kcal}, ${row.protein}`}
        onPress={() => onPress(food)}
        testID={`food-${food.id}`}
        className="flex-1 flex-row items-center gap-3 active:opacity-70">
        <IconBadge icon={row.visuals.icon} tone={row.visuals.tone} shape="square" />
        <View className="flex-1 gap-1">
          <View className="flex-row flex-wrap items-center gap-2">
            <Text variant="body" weight="semibold" numberOfLines={2} className="shrink">
              {row.name}
            </Text>
            {food.isEstimate ? <Chip label={t('foods.row.estimate')} tone="warning" /> : null}
          </View>
          <Text variant="caption" className="text-muted" numberOfLines={1}>
            {row.serving}
          </Text>
        </View>
        <View className="items-end gap-0.5">
          <Text variant="body" weight="bold" className="text-kcal">
            {row.kcal}
          </Text>
          <Text variant="caption" className="text-protein">
            {row.protein}
          </Text>
        </View>
      </PressableScale>
      <FavoriteButton
        isFavorite={food.isFavorite}
        onToggle={(favorite) => onToggleFavorite(food, favorite)}
        testID={`food-${food.id}-favorite`}
      />
    </View>
  );
};
