import { useTranslation } from 'react-i18next';

import { PROFILE_LIMITS } from '@/domain/nutrition';
import { Banner } from '@/shared/ui';

/** Shown on O7 when the user is under 18. */
export const MinorAgeNote = ({ age }: { age: number }) => {
  const { t } = useTranslation();
  if (age >= PROFILE_LIMITS.adultAge) return null;
  return (
    <Banner
      tone="warning"
      icon="triangle-alert"
      message={t('onboarding.results.minorNote')}
      testID="results-minor-note"
    />
  );
};
