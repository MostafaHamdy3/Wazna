import { getStorage, storageKeys } from '@/shared/storage';

import type { SeedVersionStore } from './run-seed';

/** The applied seed version in encrypted MMKV (§10.3). Wiped together with the DB. */
export const mmkvSeedVersionStore: SeedVersionStore = {
  get: () => getStorage().getNumber(storageKeys.seedVersion) ?? 0,
  set: (version) => getStorage().set(storageKeys.seedVersion, version),
};
