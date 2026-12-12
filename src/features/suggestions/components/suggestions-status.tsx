import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Button, Skeleton, Text } from '@/shared/ui';

interface SuggestionsStatusProps {
  status: 'loading' | 'error' | 'done' | 'empty';
  onRetry: () => void;
  /** Skeleton rows while loading. */
  rows: number;
}

/** Everything but the list itself: loading, error, «خلّصت سعراتك», nothing fits. */
export const SuggestionsStatus = ({ status, onRetry, rows }: SuggestionsStatusProps) => {
  const { t } = useTranslation();

  if (status === 'loading') {
    return (
      <View
        accessible
        accessibilityRole="progressbar"
        accessibilityLabel={t('common.loading')}
        className="gap-3">
        {Array.from({ length: rows }, (_, i) => (
          <Skeleton key={i} className="h-16 w-full rounded-card" />
        ))}
      </View>
    );
  }

  if (status === 'error') {
    return (
      <View className="items-start gap-3" testID="suggestions-error">
        <Text variant="body-sm" className="text-muted">
          {t('today.suggestions.loadError')}
        </Text>
        <Button
          label={t('common.retry')}
          onPress={onRetry}
          variant="secondary"
          size="md"
          fullWidth={false}
        />
      </View>
    );
  }

  const key = status === 'done' ? 'done' : 'empty';
  return (
    <View className="gap-1" testID={`suggestions-${key}`}>
      <Text variant="body" weight="semibold">
        {t(`today.suggestions.${key}.title`)}
      </Text>
      <Text variant="body-sm" className="text-muted">
        {t(`today.suggestions.${key}.message`)}
      </Text>
    </View>
  );
};
