import { useQuery } from '@tanstack/react-query';

import { logKeys } from '../data/logs.keys';
import { useLogsRepository } from '../data/logs.repository';

/** One entry for S4. Disabled while the route param is invalid. */
export const useLogEntry = (id: string | null) => {
  const repository = useLogsRepository();
  return useQuery({
    queryKey: logKeys.entry(id ?? ''),
    queryFn: () => repository.getById(id ?? ''),
    enabled: id !== null,
    staleTime: Infinity,
  });
};
