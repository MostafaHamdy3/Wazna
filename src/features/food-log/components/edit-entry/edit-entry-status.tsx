import { useTranslation } from 'react-i18next';

import { EmptyState, SkeletonCard } from '@/shared/ui';

interface EditEntryStatusProps {
  status: 'pending' | 'error' | 'missing';
  onRetry: () => void;
}

/** S4 while loading, on error, or when the id is invalid / the entry is gone. */
export const EditEntryStatus = ({ status, onRetry }: EditEntryStatusProps) => {
  const { t } = useTranslation();
  if (status === 'pending') return <SkeletonCard accessibilityLabel={t('common.loading')} />;
  if (status === 'error') {
    return (
      <EmptyState
        icon="triangle-alert"
        tone="danger"
        title={t('errors.generic')}
        message={t('today.entry.loadError')}
        action={{ label: t('common.retry'), onPress: onRetry, variant: 'secondary' }}
        testID="entry-error"
      />
    );
  }
  return (
    <EmptyState
      icon="search"
      tone="muted"
      title={t('today.entry.notFoundTitle')}
      message={t('today.entry.notFoundMessage')}
      testID="entry-missing"
    />
  );
};
