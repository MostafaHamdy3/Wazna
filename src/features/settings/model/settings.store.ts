import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { Language } from '@/shared/i18n';
import { storageKeys, validatedPersist } from '@/shared/storage';

import { defaultSettings } from './settings.defaults';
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

/** Client preferences (§12.1). Always read with a selector: useSettings((s) => s.theme). */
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
    validatedPersist<SettingsState, typeof persistedSettingsSchema>({
      name: storageKeys.settings,
      version: SETTINGS_VERSION,
      schema: persistedSettingsSchema,
    }),
  ),
);

/** Loads persisted settings from MMKV. Call once, after initStorage(). */
export const hydrateSettings = async (): Promise<PersistedSettings> => {
  await useSettings.persist.rehydrate();
  return useSettings.getState();
};
