import { useTranslation } from 'react-i18next';

import type { Profile, TargetsBreakdown } from '@/domain/nutrition';

import { buildCalculationSteps } from '../model/calculation-steps';

export const useCalculationSteps = (profile: Profile, breakdown: TargetsBreakdown) => {
  const { t } = useTranslation();
  return buildCalculationSteps(profile, breakdown, t);
};
