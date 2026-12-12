import { useTranslation } from 'react-i18next';

import { formatInt } from '@/shared/lib/format';
import { Banner } from '@/shared/ui';

import { useKcalCheck } from '../../hooks/use-kcal-check';

/** Soft warning only: saving stays allowed (§14 S3). */
export const KcalMismatchBanner = () => {
  const { t } = useTranslation();
  const mismatch = useKcalCheck();
  if (!mismatch) return null;

  return (
    <Banner
      tone="warning"
      icon="triangle-alert"
      message={t('food.form.mismatch', { kcal: formatInt(mismatch.computedKcal) })}
      testID="custom-kcal-mismatch"
    />
  );
};
