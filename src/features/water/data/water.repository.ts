import { createRepositoryContext } from '@/shared/lib/create-repository-context';
import type { DateKey } from '@/shared/lib/date';

/** Water log for one day (§12.4). */
export interface WaterRepository {
  /** Logs `count` glasses of `ml` each (default 1). */
  add: (date: DateKey, ml: number, count?: number) => Promise<void>;
  /** Removes the latest `count` entries of the day (default 1). No-op when the day is empty. */
  undoLast: (date: DateKey, count?: number) => Promise<void>;
  /** Total ml drunk on the day (0 when empty). */
  totalByDate: (date: DateKey) => Promise<number>;
}

export const [WaterRepositoryProvider, useWaterRepository] =
  createRepositoryContext<WaterRepository>('WaterRepository');
