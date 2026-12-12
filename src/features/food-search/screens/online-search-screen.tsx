import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { EmptyState, ScreenHeader, ScreenScaffold } from '@/shared/ui';

/** S2 — Online search. Placeholder until the online-search phase (§19 Phase 8). */
export const OnlineSearchScreen = () => {
  const { t } = useTranslation();
  return (
    <ScreenScaffold
      testID="online-search"
      header={
        <ScreenHeader
          backLabel={t('common.back')}
          onBack={() => router.back()}
          title={t('search.title')}
        />
      }>
      <EmptyState
        icon="cloud"
        title={t('common.comingSoon.title')}
        message={t('common.comingSoon.message')}
      />
    </ScreenScaffold>
  );
};
