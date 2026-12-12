import { useQuery } from '@tanstack/react-query';

import type { DateKey } from '@/shared/lib/date';

import { waterKeys } from '../data/water.keys';
import { useWaterRepository } from '../data/water.repository';

/** ml drunk on `date`. Local data: never stale, invalidated by the mutations. */
export const useWaterTotal = (date: DateKey) => {
  const repository = useWaterRepository();
  return useQuery({
    queryKey: waterKeys.day(date),
    queryFn: () => repository.totalByDate(date),
    staleTime: Infinity,
  });
};
