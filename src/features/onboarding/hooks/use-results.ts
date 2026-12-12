import { useTranslation } from 'react-i18next';

import { explainTargets } from '@/domain/nutrition';
import { formatOneDecimal } from '@/shared/lib/format';

import { useCompleteOnboarding } from './use-complete-onboarding';
import { useDraftProfile } from './use-draft-profile';

/**
 * O7 data: the profile from the draft and its targets, computed once and shared by every
 * card (derived, never stored). null when the draft is incomplete (app killed mid-flow).
 */
export const useResults = () => {
  const { t } = useTranslation();
  const profile = useDraftProfile();
  const complete = useCompleteOnboarding();
  if (!profile) return null;

  const breakdown = explainTargets(profile);
  return {
    profile,
    breakdown,
    targets: breakdown.targets,
    title: profile.name
      ? t('onboarding.results.titleWithName', { name: profile.name })
      : t('onboarding.results.title'),
    subtitle: t('onboarding.results.basis', {
      height: profile.heightCm,
      weight: formatOneDecimal(profile.weightKg),
      activity: t(`activity.${profile.activity}.adjective`),
      goal: t(`goals.${profile.goal}.short`),
    }),
    start: () => complete(profile),
  };
};
