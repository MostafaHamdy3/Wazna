import { useQuery } from '@tanstack/react-query';

import type { DateKey } from '@/shared/lib/date';

import { logKeys } from '../data/logs.keys';
import { useLogsRepository } from '../data/logs.repository';

/** kcal/protein/carbs/fat eaten on `date`, summed in SQL. */
export const useDailyTotals = (date: DateKey) => {
  const repository = useLogsRepository();
  return useQuery({
    queryKey: logKeys.totals(date),
    queryFn: () => repository.dailyTotals(date),
    staleTime: Infinity,
  });
};
