import { router } from 'expo-router';

import type { Language } from '@/shared/i18n';
import { logger } from '@/shared/lib/logger';

import { changeLanguage } from '../model/change-language';
import { useSettings } from '../model/settings.store';

/** S5-A: tapping another language applies it right away and restarts the app (§10.5). */
export const useLanguageSheet = () => {
  const current = useSettings((s) => s.language);

  const select = async (language: Language) => {
    if (language === current) return;
    try {
      await changeLanguage(language); // reloads the app
    } catch (error) {
      logger.error('changeLanguage failed', (error as Error)?.name);
    }
  };

  return {
    current,
    select: (language: Language) => void select(language),
    close: () => router.back(),
  };
};
