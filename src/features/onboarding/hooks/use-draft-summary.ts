import { useTranslation } from 'react-i18next';
import { useShallow } from 'zustand/react/shallow';

import { formatOneDecimal } from '@/shared/lib/format';

import { useOnboardingStore } from '../model/onboarding.store';

/** O6 summary lines of the earlier answers. */
export const useDraftSummary = () => {
  const { t } = useTranslation();
  const d = useOnboardingStore(
    useShallow((s) => ({
      name: s.name.trim(),
      age: s.age,
      heightCm: s.heightCm,
      weightKg: s.weightKg,
      activity: s.activity,
    })),
  );

  return {
    who: [d.name, `${d.age} ${t('units.years')}`].filter(Boolean).join(' · '),
    body: `${d.heightCm} ${t('units.cm')} · ${formatOneDecimal(d.weightKg)} ${t('units.kg')}`,
    activity: d.activity ? t(`activity.${d.activity}.summary`) : null,
  };
};
