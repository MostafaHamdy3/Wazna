import { useQuery } from '@tanstack/react-query';

import type { DateKey } from '@/shared/lib/date';

import { logKeys } from '../data/logs.keys';
import { useLogsRepository } from '../data/logs.repository';
import { buildMealSections } from '../model/meal-sections';

/** The day's entries, pre-shaped into the 4 meal sections in `select` (§7.3). */
export const useMealSections = (date: DateKey) => {
  const repository = useLogsRepository();
  return useQuery({
    queryKey: logKeys.entries(date),
    queryFn: () => repository.listByDate(date),
    staleTime: Infinity,
    select: buildMealSections,
  });
};
