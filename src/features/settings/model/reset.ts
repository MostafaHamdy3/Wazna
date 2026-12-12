import { deleteDatabaseFiles } from '@/shared/db';
import { reloadApp } from '@/shared/lib/reload-app';
import { clearStorage, deleteSecret } from '@/shared/storage';

/**
 * Wipes all local data and restarts (§9.1): DB file, every MMKV key, the secure-store key.
 * On the next launch a fresh key is generated and the user lands on onboarding.
 * In-memory caches (React Query, stores) disappear with the reload.
 */
export const resetAllData = async (): Promise<void> => {
  await deleteDatabaseFiles();
  clearStorage();
  await deleteSecret();
  await reloadApp();
};
