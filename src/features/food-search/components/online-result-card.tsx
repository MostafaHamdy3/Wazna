import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Icon } from '@/shared/icons';
import { PressableScale, Text } from '@/shared/ui';

import { useOnlineResultRow } from '../hooks/use-online-result-row';
import type { OnlineFood } from '../model/online-food';
import { SourceBadge } from './source-badge';

interface OnlineResultCardProps {
  food: OnlineFood;
  onPress: (food: OnlineFood) => void;
  /** Compact = the T2 inline list (no macro footer). */
  compact?: boolean;
}

/**
 * One online result: name, brand, source, kcal + protein per 100 g. The whole card and its
 * «+ أضف للوجبة» open S1, where the amount is chosen.
 */
export const OnlineResultCard = ({ food, onPress, compact = false }: OnlineResultCardProps) => {
  const { t } = useTranslation();
  const row = useOnlineResultRow(food);

  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={row.a11y}
      onPress={() => onPress(food)}
      testID={`online-${food.id}`}
      className="gap-3 rounded-card border border-border bg-surface p-4 active:opacity-70">
      <View className="flex-row items-start gap-3">
        <View className="flex-1 gap-1.5">
          <Text variant="body" weight="semibold" numberOfLines={2}>
            {row.name}
          </Text>
          {food.brand ? (
            <Text variant="caption" className="text-muted" numberOfLines={1}>
              {food.brand}
            </Text>
          ) : null}
          <SourceBadge source={food.source} />
        </View>
        <View className="items-end gap-0.5">
          <Text variant="body" weight="bold" className="text-kcal">
            {row.kcal}
          </Text>
          <Text variant="caption" className="text-protein">
            {row.protein}
          </Text>
        </View>
      </View>
      {compact ? null : (
        <View className="flex-row items-center justify-between gap-3 border-t border-border pt-3">
          <Text variant="caption" className="flex-1 text-muted">
            {row.carbsFat}
          </Text>
          <View className="flex-row items-center gap-1 rounded-chip bg-primary-soft px-3 py-1.5">
            <Icon name="plus" size={14} color="primary" />
            <Text variant="caption" weight="semibold" className="text-primary">
              {t('search.row.add')}
            </Text>
          </View>
        </View>
      )}
    </PressableScale>
  );
};
