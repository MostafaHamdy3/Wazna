import { QueryClient } from '@tanstack/react-query';

/**
 * React Query owns all SQLite reads and network data (§7.2).
 * Local SQLite queries set `staleTime: Infinity` + explicit invalidation per query;
 * network queries (online search) set their own staleTime / placeholderData.
 */
export const createQueryClient = (): QueryClient => {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: 1,
        refetchOnWindowFocus: false, // no polling, no focus refetch for local data
        refetchOnReconnect: false,
      },
      mutations: {
        retry: 0,
      },
    },
  });
};
