import { useTranslation } from 'react-i18next';

import { useProfile } from '@/features/profile';

/** «مرحبا يا أحمد»; no name → «مرحبا» alone. */
export const useGreeting = () => {
  const { t } = useTranslation();
  const name = useProfile()?.name?.trim();

  if (name) {
    return { name, text: t('today.greeting.withName', { name }) };
  }
  return { name: null, text: t('today.greeting.noName') };
};
