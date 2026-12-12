import { useTranslation } from 'react-i18next';
import { Pressable, View } from 'react-native';

import { SUGGESTION_LIMITS } from '@/domain/nutrition';
import { formatInt } from '@/shared/lib/format';
import { Card, IconBadge, Text } from '@/shared/ui';

import { useSuggestionsCard } from '../hooks/use-suggestions-card';
import { SuggestionsList } from './suggestions-list';

/** T1 suggestions card (§14): the top 3 for the current meal + «عرض الكل» → S7. */
export const SuggestionsCard = () => {
  const { t } = useTranslation();
  const card = useSuggestionsCard();
  const hasMore = card.state.status === 'ready' && card.state.items.length > 0;

  return (
    <Card tone="warning" className="gap-3" testID="suggestions-card">
      <View className="flex-row items-center gap-3">
        <IconBadge icon="sparkles" tone="warning" shape="square" size="sm" />
        <Text variant="h3" className="flex-1" accessibilityRole="header">
          {t('today.suggestions.title')}
        </Text>
        {hasMore ? (
          <Pressable
            accessibilityRole="button"
            onPress={card.openAll}
            hitSlop={12}
            testID="suggestions-see-all">
            <Text variant="body-sm" weight="semibold" className="text-primary">
              {t('today.suggestions.seeAll')}
            </Text>
          </Pressable>
        ) : null}
      </View>
      {hasMore && card.remaining ? (
        <Text variant="body-sm" className="text-muted">
          {t('today.suggestions.caption', { kcal: formatInt(card.remaining.kcal) })}
        </Text>
      ) : null}
      <SuggestionsList
        state={card.state}
        onRetry={card.retry}
        onOpenFood={card.openFood}
        loadingRows={SUGGESTION_LIMITS.card}
      />
    </Card>
  );
};
