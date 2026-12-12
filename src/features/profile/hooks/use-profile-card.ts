import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { formatInt, formatOneDecimal } from '@/shared/lib/format';

import { useProfile } from '../model/profile.store';

/** T4 profile card: avatar initial, name, the «ذكر · 30 سنة · 175 سم · 80 كجم» line → S8. */
export const useProfileCard = () => {
  const { t } = useTranslation();
  const profile = useProfile();
  if (!profile) return null;

  const name = profile.name?.trim() || null;
  const summary = [
    t(`onboarding.sex.${profile.sex}`),
    `${formatInt(profile.age)} ${t('units.years')}`,
    `${formatInt(profile.heightCm)} ${t('units.cm')}`,
    `${formatOneDecimal(profile.weightKg)} ${t('units.kg')}`,
  ].join(' · ');

  return {
    name: name ?? t('profile.card.noName'),
    initial: name ? name.charAt(0).toUpperCase() : null,
    summary,
    goal: profile.goal,
    openEdit: () => router.push('/profile/edit'),
  };
};
