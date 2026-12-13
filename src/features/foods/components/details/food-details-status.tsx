import { useTranslation } from 'react-i18next';

import { EmptyState, SkeletonCard } from '@/shared/ui';

interface FoodDetailsStatusProps {
  status: 'pending' | 'error' | 'online_error' | 'missing';
  onRetry: () => void;
}

/** S1 while loading, on error (local or online), or when the id is invalid / the food is gone. */
export const FoodDetailsStatus = ({ status, onRetry }: FoodDetailsStatusProps) => {
  const { t } = useTranslation();
  if (status === 'pending') return <SkeletonCard accessibilityLabel={t('common.loading')} />;
  if (status === 'online_error') {
    return (
      <EmptyState
        icon="wifi-off"
        tone="danger"
        title={t('errors.generic')}
        message={t('food.details.onlineLoadError')}
        action={{ label: t('common.retry'), onPress: onRetry, variant: 'secondary' }}
        testID="food-online-error"
      />
    );
  }
  if (status === 'error') {
    return (
      <EmptyState
        icon="triangle-alert"
        tone="danger"
        title={t('errors.generic')}
        message={t('food.details.loadError')}
        action={{ label: t('common.retry'), onPress: onRetry, variant: 'secondary' }}
        testID="food-error"
      />
    );
  }
  return (
    <EmptyState
      icon="search"
      tone="muted"
      title={t('food.details.notFoundTitle')}
      message={t('food.details.notFoundMessage')}
      testID="food-missing"
    />
  );
};
