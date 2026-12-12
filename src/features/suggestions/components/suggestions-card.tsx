import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Card, IconBadge, Text } from '@/shared/ui';

/**
 * T1 suggestions card. Placeholder until the suggestions engine (§15, Phase 11) and the
 * seeded food list exist; it then shows the top 3 + «عرض الكل» → S7.
 */
export const SuggestionsCard = () => {
  const { t } = useTranslation();
  return (
    <Card tone="warning" className="gap-3" testID="suggestions-card">
      <View className="flex-row items-center gap-3">
        <IconBadge icon="sparkles" tone="warning" shape="square" size="sm" />
        <Text variant="h3" className="flex-1">
          {t('today.suggestions.title')}
        </Text>
      </View>
      <Text variant="body-sm" className="text-muted">
        {t('today.suggestions.soon')}
      </Text>
    </Card>
  );
};
