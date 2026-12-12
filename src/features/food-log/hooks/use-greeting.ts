import { useTranslation } from 'react-i18next';

import { useProfile } from '@/features/profile';

const MORNING = { from: 5, to: 12 } as const;

/** «صباح الخير يا أحمد» before noon, «مساء الخير…» after; no name → greeting alone. */
export const useGreeting = () => {
  const { t } = useTranslation();
  const name = useProfile()?.name?.trim();
  const hour = new Date().getHours();
  const isMorning = hour >= MORNING.from && hour < MORNING.to;

  if (name) {
    return {
      name,
      text: isMorning
        ? t('today.greeting.morning', { name })
        : t('today.greeting.evening', { name }),
    };
  }
  return {
    name: null,
    text: isMorning ? t('today.greeting.morningNoName') : t('today.greeting.eveningNoName'),
  };
};
