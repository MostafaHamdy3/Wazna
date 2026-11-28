import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { getDeviceLanguage, type Language } from '@/shared/i18n';
import { logger } from '@/shared/lib/logger';
import { storageKeys, zustandStorage } from '@/shared/storage';

import {
  persistedSettingsSchema,
  type PersistedSettings,
  type ThemePreference,
} from './settings.schema';

interface SettingsActions {
  setLanguage: (language: Language) => void;
  setTheme: (theme: ThemePreference) => void;
  setWaterGlassMl: (ml: PersistedSettings['waterGlassMl']) => void;
  setOnboardingDone: (done: boolean) => void;
  setCrashReportsEnabled: (enabled: boolean) => void;
}

export type SettingsState = PersistedSettings & SettingsActions;

const SETTINGS_VERSION = 1;

export const defaultSettings = (): PersistedSettings => ({
  language: getDeviceLanguage(),
  theme: 'system',
  waterGlassMl: 250,
  onboardingDone: false,
  crashReportsEnabled: true,
});

export const useSettings = create<SettingsState>()(
  persist(
    (set) => ({
      ...defaultSettings(),
      setLanguage: (language) => set({ language }),
      setTheme: (theme) => set({ theme }),
      setWaterGlassMl: (waterGlassMl) => set({ waterGlassMl }),
      setOnboardingDone: (onboardingDone) => set({ onboardingDone }),
      setCrashReportsEnabled: (crashReportsEnabled) => set({ crashReportsEnabled }),
    }),
    {
      name: storageKeys.settings,
      version: SETTINGS_VERSION,
      storage: createJSONStorage(() => zustandStorage),
      // MMKV is created asynchronously (after the key loads), so hydrate manually at startup.
      skipHydration: true,
      partialize: ({ language, theme, waterGlassMl, onboardingDone, crashReportsEnabled }) => ({
        language,
        theme,
        waterGlassMl,
        onboardingDone,
        crashReportsEnabled,
      }),
      // Validate persisted data; fall back to defaults if it is invalid (§9.2).
      merge: (persisted, current) => {
        const parsed = persistedSettingsSchema.safeParse(persisted);
        if (!parsed.success) {
          if (persisted !== undefined) logger.warn('Invalid persisted settings, using defaults');
          return current;
        }
        return { ...current, ...parsed.data };
      },
    },
  ),
);

/** Loads persisted settings from MMKV. Call once, after initStorage(). */
export async function hydrateSettings(): Promise<PersistedSettings> {
  await useSettings.persist.rehydrate();
  const { language, theme, waterGlassMl, onboardingDone, crashReportsEnabled } =
    useSettings.getState();
  return { language, theme, waterGlassMl, onboardingDone, crashReportsEnabled };
}
