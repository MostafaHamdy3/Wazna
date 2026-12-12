import { useTranslation } from 'react-i18next';

import { EmptyState, SkeletonCard } from '@/shared/ui';

interface MealsStatusProps {
  status: 'pending' | 'error' | 'success';
  onRetry: () => void;
}

/** Shown in place of the meal cards while they load or if loading failed. */
export const MealsStatus = ({ status, onRetry }: MealsStatusProps) => {
  const { t } = useTranslation();
  if (status === 'pending') return <SkeletonCard accessibilityLabel={t('common.loading')} />;
  if (status === 'error') {
    return (
      <EmptyState
        icon="triangle-alert"
        tone="danger"
        title={t('errors.generic')}
        message={t('today.loadError')}
        action={{ label: t('common.retry'), onPress: onRetry, variant: 'secondary' }}
        testID="meals-error"
      />
    );
  }
  return null;
};
