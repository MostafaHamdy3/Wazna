import { useQuery } from '@tanstack/react-query';

import type { DateKey } from '@/shared/lib/date';

import { logKeys } from '../data/logs.keys';
import { useLogsRepository } from '../data/logs.repository';
import type { LogEntry } from '../model/log-entry';

const foodIdsOf = (entries: LogEntry[]) =>
  entries.flatMap((entry) => (entry.foodId ? [entry.foodId] : []));

/** Ids of the foods logged on `date`. Shares the day's entries query with T1's meal cards. */
export const useLoggedFoodIds = (date: DateKey) => {
  const repository = useLogsRepository();
  return useQuery({
    queryKey: logKeys.entries(date),
    queryFn: () => repository.listByDate(date),
    staleTime: Infinity,
    select: foodIdsOf,
  });
};
