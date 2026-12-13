import { useTranslation } from 'react-i18next';

import { Banner } from '@/shared/ui';

/** «جرب تكتب اسم الأكلة بالإنجليزي…» for Arabic queries (§13.4). */
export const EnglishTipBanner = () => {
  const { t } = useTranslation();
  return (
    <Banner
      tone="protein"
      icon="info"
      title={t('search.tipTitle')}
      message={t('search.tip')}
      testID="online-tip"
    />
  );
};
