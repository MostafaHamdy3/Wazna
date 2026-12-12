import type { z } from 'zod';
import { createJSONStorage, type PersistOptions } from 'zustand/middleware';

import { logger } from '@/shared/lib/logger';

import { zustandStorage } from './zustand-storage';

interface ValidatedPersistConfig<Schema extends z.ZodObject> {
  /** MMKV key, from storageKeys. */
  name: string;
  version: number;
  /** Shape of the persisted slice. Its keys are what gets saved. */
  schema: Schema;
  /**
   * Upgrades data saved by an older `version` (§5.6). Its result is still validated by
   * `schema`. Default: pass the old data through, so a version bump that only adds
   * optional/defaulted fields keeps the user's data instead of dropping it.
   */
  migrate?: (persisted: unknown, fromVersion: number) => unknown;
}

const keepAsIs = (persisted: unknown) => persisted;

/**
 * zustand `persist` options shared by every persisted store (§12.1):
 * - saves only the schema's keys (actions never reach storage)
 * - migrates older versions, then validates on rehydrate and falls back to defaults (§9.2)
 * - hydrates manually at startup: MMKV only exists after the key loads (skipHydration)
 */
export const validatedPersist = <State extends z.infer<Schema>, Schema extends z.ZodObject>({
  name,
  version,
  schema,
  migrate = keepAsIs,
}: ValidatedPersistConfig<Schema>): PersistOptions<State, z.infer<Schema>> => {
  const keys = Object.keys(schema.shape) as (keyof z.infer<Schema> & keyof State)[];

  return {
    name,
    version,
    storage: createJSONStorage(() => zustandStorage),
    skipHydration: true,
    // Without `migrate`, zustand silently discards state saved under an older version.
    // Validation happens in `merge`, so the cast only hands the value over.
    migrate: (persisted, fromVersion) => migrate(persisted, fromVersion) as z.infer<Schema>,
    partialize: (state) =>
      Object.fromEntries(keys.map((key) => [key, state[key]])) as z.infer<Schema>,
    merge: (persisted, current) => {
      const parsed = schema.safeParse(persisted);
      if (parsed.success) return { ...current, ...parsed.data };
      if (persisted !== undefined) logger.warn(`Invalid persisted state "${name}", using defaults`);
      return current;
    },
  };
};
