import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Text } from '@/shared/ui';

import type { OnlineSource } from '../model/online-food';
import type { SearchNotice } from '../model/search-view';
import { EnglishTipBanner } from './english-tip-banner';
import { SearchNoticeBanner } from './search-notice-banner';
import { SourceFilterChips } from './source-filter-chips';

interface OnlineSearchListHeaderProps {
  sources: readonly OnlineSource[];
  onToggleSource: (source: OnlineSource) => void;
  showTip: boolean;
  notice: SearchNotice | null;
  /** null when there are no results to title. */
  resultCount: number | null;
  onRetry: () => void;
}

/** S2 above the results: intro, source chips, tip, partial-failure note, results title. */
export const OnlineSearchListHeader = ({
  sources,
  onToggleSource,
  showTip,
  notice,
  resultCount,
  onRetry,
}: OnlineSearchListHeaderProps) => {
  const { t } = useTranslation();
  return (
    <View className="gap-4 pb-4 pt-5">
      <View className="gap-1">
        <Text variant="h2" accessibilityRole="header">
          {t('search.heading')}
        </Text>
        <Text variant="body-sm" className="text-muted">
          {t('search.subtitle')}
        </Text>
      </View>
      <SourceFilterChips selected={sources} onToggle={onToggleSource} />
      {showTip ? <EnglishTipBanner /> : null}
      {notice ? <SearchNoticeBanner notice={notice} onRetry={onRetry} /> : null}
      {resultCount !== null ? (
        <View className="flex-row items-center justify-between gap-3">
          <Text variant="body" weight="semibold">
            {t('search.resultsTitle', { count: resultCount })}
          </Text>
          <Text variant="caption" className="text-muted">
            {t('search.per100g')}
          </Text>
        </View>
      ) : null}
    </View>
  );
};
