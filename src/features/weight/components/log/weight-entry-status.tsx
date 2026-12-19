import { useTranslation } from 'react-i18next';

import { EmptyState, SkeletonCard } from '@/shared/ui';

interface WeightEntryStatusProps {
  status: 'pending' | 'error' | 'missing';
  onRetry: () => void;
}

/** S6 edit mode while loading, on error, or when the day is invalid / its weigh-in is gone. */
export const WeightEntryStatus = ({ status, onRetry }: WeightEntryStatusProps) => {
  const { t } = useTranslation();
  if (status === 'pending') return <SkeletonCard accessibilityLabel={t('common.loading')} />;
  if (status === 'error') {
    return (
      <EmptyState
        icon="triangle-alert"
        tone="danger"
        title={t('errors.generic')}
        message={t('progress.weight.loadError')}
        action={{ label: t('common.retry'), onPress: onRetry, variant: 'secondary' }}
        testID="weight-entry-error"
      />
    );
  }
  return (
    <EmptyState
      icon="search"
      tone="muted"
      title={t('progress.weight.edit.notFoundTitle')}
      message={t('progress.weight.edit.notFoundMessage')}
      testID="weight-entry-missing"
    />
  );
};
