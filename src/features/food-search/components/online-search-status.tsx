import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Banner, EmptyState, SkeletonCard } from '@/shared/ui';

import type { SearchView } from '../model/search-view';
import { RateLimitCountdown } from './rate-limit-countdown';

type StatusView = Exclude<SearchView, { kind: 'results' }>;

interface OnlineSearchStatusProps {
  view: StatusView;
  onRetry: () => void;
  /** «أضف أكلة بنفسك» on the empty state (S3); hidden when absent. */
  onAddOwnFood?: () => void;
  /** Fewer skeletons inside T2. */
  skeletons?: number;
}

/** Every non-result state of an online search (SCREENS.md S2 «States»). */
export const OnlineSearchStatus = ({
  view,
  onRetry,
  onAddOwnFood,
  skeletons = 3,
}: OnlineSearchStatusProps) => {
  const { t } = useTranslation();
  switch (view.kind) {
    case 'idle':
      return (
        <EmptyState
          icon="search"
          tone="muted"
          title={t('search.idleTitle')}
          message={t('search.idleMessage')}
          testID="online-idle"
        />
      );
    case 'loading':
      return (
        <View className="gap-3" testID="online-loading">
          {Array.from({ length: skeletons }, (_, i) => (
            <SkeletonCard key={i} accessibilityLabel={t('common.loading')} />
          ))}
        </View>
      );
    case 'empty':
      return (
        <EmptyState
          icon="search"
          tone="muted"
          title={t('search.emptyTitle')}
          message={t('search.emptyMessage')}
          action={
            onAddOwnFood ? { label: t('search.emptyAction'), onPress: onAddOwnFood } : undefined
          }
          testID="online-empty"
        />
      );
    case 'offline':
      return (
        <EmptyState
          icon="wifi-off"
          tone="danger"
          title={t('errors.offlineTitle')}
          message={t('errors.offlineMessage')}
          action={{ label: t('common.retry'), onPress: onRetry, variant: 'secondary' }}
          testID="online-offline"
        />
      );
    case 'rate_limited':
      return (
        <Banner
          tone="warning"
          icon="clock"
          title={t('search.rateLimitedTitle')}
          message={t('search.rateLimitedMessage')}
          accessory={<RateLimitCountdown retryAt={view.retryAt} onDone={onRetry} />}
          testID="online-rate-limited"
        />
      );
    case 'error':
      return (
        <EmptyState
          icon="triangle-alert"
          tone="danger"
          title={t('errors.generic')}
          message={t('search.errorMessage')}
          action={{ label: t('common.retry'), onPress: onRetry, variant: 'secondary' }}
          testID="online-error"
        />
      );
  }
};
