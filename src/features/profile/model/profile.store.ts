import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { Profile } from '@/domain/nutrition';
import { storageKeys, validatedPersist } from '@/shared/storage';

import { persistedProfileSchema } from './profile.schema';

interface ProfileState {
  profile: Profile | null;
  setProfile: (profile: Profile) => void;
  updateProfile: (patch: Partial<Profile>) => void;
}

const PROFILE_VERSION = 1;

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      profile: null,
      setProfile: (profile) => set({ profile }),
      updateProfile: (patch) =>
        set((state) => (state.profile ? { profile: { ...state.profile, ...patch } } : state)),
    }),
    validatedPersist<ProfileState, typeof persistedProfileSchema>({
      name: storageKeys.profile,
      version: PROFILE_VERSION,
      schema: persistedProfileSchema,
    }),
  ),
);

/** Loads the persisted profile from MMKV. Call once, after initStorage(). */
export const hydrateProfile = async (): Promise<void> => {
  await useProfileStore.persist.rehydrate();
};

/** Selector hook: the current profile (or null before onboarding). */
export const useProfile = () => useProfileStore((s) => s.profile);
