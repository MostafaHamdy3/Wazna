import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { EmptyState, SkeletonCard } from '@/shared/ui';

import type { FoodsEmptyKind } from '../../model/foods-empty';

interface FoodsStatusProps {
  status: 'pending' | 'error' | 'success';
  empty: FoodsEmptyKind;
  onRetry: () => void;
  onSearchOnline: () => void;
  onAddFood: () => void;
}

/** Replaces the list while loading, on error, or when nothing matches. */
export const FoodsStatus = ({
  status,
  empty,
  onRetry,
  onSearchOnline,
  onAddFood,
}: FoodsStatusProps) => {
  const { t } = useTranslation();

  if (status === 'pending') {
    return (
      <View className="gap-3">
        <SkeletonCard accessibilityLabel={t('common.loading')} />
        <SkeletonCard accessibilityLabel={t('common.loading')} />
      </View>
    );
  }
  if (status === 'error') {
    return (
      <EmptyState
        icon="triangle-alert"
        tone="danger"
        title={t('errors.generic')}
        message={t('foods.loadError')}
        action={{ label: t('common.retry'), onPress: onRetry, variant: 'secondary' }}
        testID="foods-error"
      />
    );
  }

  switch (empty) {
    case 'search':
      return (
        <EmptyState
          icon="search"
          title={t('foods.empty.searchTitle')}
          message={t('foods.empty.searchMessage')}
          action={{ label: t('foods.empty.searchAction'), onPress: onSearchOnline }}
          testID="foods-empty-search"
        />
      );
    case 'favorites':
      return (
        <EmptyState
          icon="heart"
          tone="danger"
          title={t('foods.empty.favoritesTitle')}
          message={t('foods.empty.favoritesMessage')}
          testID="foods-empty-favorites"
        />
      );
    case 'mine':
      return (
        <EmptyState
          icon="chef-hat"
          title={t('foods.empty.mineTitle')}
          message={t('foods.empty.mineMessage')}
          action={{ label: t('foods.addFood'), onPress: onAddFood }}
          testID="foods-empty-mine"
        />
      );
    case 'category':
      return (
        <EmptyState
          icon="utensils"
          tone="muted"
          title={t('foods.empty.categoryTitle')}
          message={t('foods.empty.categoryMessage')}
          testID="foods-empty-category"
        />
      );
  }
};
