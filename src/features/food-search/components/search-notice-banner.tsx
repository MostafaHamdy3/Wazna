import { useTranslation } from 'react-i18next';

import { Banner } from '@/shared/ui';

import type { SearchNotice } from '../model/search-view';
import { RateLimitCountdown } from './rate-limit-countdown';

interface SearchNoticeBannerProps {
  notice: SearchNotice;
  onRetry: () => void;
}

/** Shown above partial results: one source rate-limited (with countdown) or down (with retry). */
export const SearchNoticeBanner = ({ notice, onRetry }: SearchNoticeBannerProps) => {
  const { t } = useTranslation();
  if (notice.kind === 'rate_limited') {
    return (
      <Banner
        tone="warning"
        icon="clock"
        message={t('search.rateLimitedTitle')}
        accessory={<RateLimitCountdown retryAt={notice.retryAt} onDone={onRetry} />}
        testID="online-notice-rate-limited"
      />
    );
  }
  return (
    <Banner
      tone="warning"
      icon="triangle-alert"
      message={t('search.sourceDown')}
      action={{ label: t('common.retry'), onPress: onRetry }}
      testID="online-notice-source-down"
    />
  );
};
