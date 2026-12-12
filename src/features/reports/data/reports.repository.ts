import { createRepositoryContext } from '@/shared/lib/create-repository-context';
import type { DateKey } from '@/shared/lib/date';

import type { ReportData } from '../model/report-data';

/** T3-B aggregates (§12.4, §16). Read-only: it never writes. */
export interface ReportsRepository {
  /** Per-day food and water totals and the weigh-ins in [from, to], aggregated in SQL (§7.5). */
  summary: (from: DateKey, to: DateKey) => Promise<ReportData>;
}

export const [ReportsRepositoryProvider, useReportsRepository] =
  createRepositoryContext<ReportsRepository>('ReportsRepository');
