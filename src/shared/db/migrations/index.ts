import { initialSchema } from './001-initial';
import type { Migration } from './migration';

export type { Migration } from './migration';

/**
 * Schema migrations, tracked with PRAGMA user_version (§12.2).
 * Append only — never edit a migration that has shipped.
 */
export const migrations: readonly Migration[] = [initialSchema];
