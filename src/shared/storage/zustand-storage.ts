import type { StateStorage } from 'zustand/middleware';

import { getStorage } from './mmkv';

/** zustand `persist` adapter backed by the encrypted MMKV instance. */
export const zustandStorage: StateStorage = {
  getItem: (name) => getStorage().getString(name) ?? null,
  setItem: (name, value) => getStorage().set(name, value),
  removeItem: (name) => {
    getStorage().remove(name);
  },
};
