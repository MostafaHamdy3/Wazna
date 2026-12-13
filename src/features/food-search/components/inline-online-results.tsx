import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Button, Text } from '@/shared/ui';

import { useInlineOnlineResults } from '../hooks/use-inline-online-results';
import { EnglishTipBanner } from './english-tip-banner';
import { OnlineResultCard } from './online-result-card';
import { OnlineSearchStatus } from './online-search-status';
import { SearchNoticeBanner } from './search-notice-banner';

export interface InlineOnlineResultsProps {
  /** Debounced search text (≥ 3 characters) the local list found nothing for. */
  text: string;
  onOpenFood: (id: string) => void;
  /** Opens S2 with the same text. */
  onSeeAll: () => void;
}

/** T2 «نتايج من النت»: the first few online results when the local search finds nothing (§13.1). */
export const InlineOnlineResults = ({ text, onOpenFood, onSeeAll }: InlineOnlineResultsProps) => {
  const { t } = useTranslation();
  const inline = useInlineOnlineResults(text, onOpenFood);
  const { view } = inline;

  return (
    <View
      className="gap-3 rounded-card border border-border bg-surface-2 p-4"
      testID="foods-online">
      <View className="flex-row items-center justify-between gap-3">
        <Text variant="body" weight="semibold" accessibilityRole="header">
          {t('search.inlineTitle')}
        </Text>
        <Text variant="caption" className="text-muted">
          {t('search.per100gShort')}
        </Text>
      </View>
      {view.kind === 'results' ? (
        <>
          {view.notice ? <SearchNoticeBanner notice={view.notice} onRetry={inline.retry} /> : null}
          {view.foods.map((food) => (
            <OnlineResultCard key={food.id} food={food} onPress={inline.openFood} compact />
          ))}
        </>
      ) : (
        <OnlineSearchStatus view={view} onRetry={inline.retry} skeletons={2} />
      )}
      {inline.showTip ? <EnglishTipBanner /> : null}
      <Button
        label={t('search.seeAll')}
        variant="secondary"
        leadingIcon="cloud"
        onPress={onSeeAll}
        testID="foods-online-see-all"
      />
    </View>
  );
};
