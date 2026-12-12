import { useQuery } from '@tanstack/react-query';

import type { DateKey } from '@/shared/lib/date';

import { logKeys } from '../data/logs.keys';
import { useLogsRepository } from '../data/logs.repository';

/** Days in [from, to] with at least one entry (week-strip dots). */
export const useLoggedDates = (from: DateKey, to: DateKey) => {
  const repository = useLogsRepository();
  return useQuery({
    queryKey: logKeys.loggedDates(from, to),
    queryFn: () => repository.loggedDates(from, to),
    staleTime: Infinity,
  });
};
