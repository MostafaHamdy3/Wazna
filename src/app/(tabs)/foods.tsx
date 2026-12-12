// Placeholder until its phase is built.
import { useTranslation } from 'react-i18next';

import { ComingSoon } from '@/shared/ui';

const FoodsTab = () => {
  const { t } = useTranslation();
  return (
    <ComingSoon
      title={t('common.tabs.foods')}
      heading={t('common.comingSoon.title')}
      message={t('common.comingSoon.message')}
      icon="utensils"
    />
  );
};

export default FoodsTab;
