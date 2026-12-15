import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Icon } from '@/shared/icons';
import { Chip, PressableScale, Text } from '@/shared/ui';

import type { SuggestionView } from '../hooks/use-suggestions';

interface SuggestionRowProps {
  item: SuggestionView;
  onPress: (id: string) => void;
}

/** One suggestion (T1 card, S7): protein badge, name, kcal · protein, reason chip, «+». */
export const SuggestionRow = ({ item, onPress }: SuggestionRowProps) => {
  const { t } = useTranslation();
  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={`${item.name}, ${item.details}, ${item.reasonLabel}`}
      accessibilityHint={t('today.suggestions.addHint')}
      onPress={() => onPress(item.id)}
      testID={`suggestion-${item.id}`}
      className="flex-row items-center gap-3 rounded-card border border-border bg-surface p-3 active:opacity-70">
      <View className="size-12 items-center justify-center rounded-chip bg-protein/15">
        <Text variant="caption" weight="bold" className="text-protein" numberOfLines={1}>
          {item.proteinBadge}
        </Text>
      </View>
      <View className="flex-1 gap-1">
        <Text variant="body" weight="semibold" numberOfLines={2}>
          {item.name}
        </Text>
        <Text variant="caption" className="text-muted" numberOfLines={1}>
          {item.details}
        </Text>
      </View>
      {/* Chip aligns itself to the start; the wrapper centers it vertically in the row. */}
      <View className="justify-center">
        <Chip label={item.reasonLabel} tone={item.reasonTone} />
      </View>
      <View className="size-9 items-center justify-center rounded-chip border border-border">
        <Icon name="plus" size={18} color="foreground" />
      </View>
    </PressableScale>
  );
};
