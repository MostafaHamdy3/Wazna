// Placeholder until its phase is built.
import { useTranslation } from 'react-i18next';

import { ComingSoon } from '@/shared/ui';

const ProgressTab = () => {
  const { t } = useTranslation();
  return (
    <ComingSoon
      title={t('common.tabs.progress')}
      heading={t('common.comingSoon.title')}
      message={t('common.comingSoon.message')}
      icon="chart-line"
    />
  );
};

export default ProgressTab;
