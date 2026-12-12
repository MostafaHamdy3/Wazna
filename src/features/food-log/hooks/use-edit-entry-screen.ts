import { router, useLocalSearchParams } from 'expo-router';

import { parseEntryId } from '../model/route-params';
import { useLogEntry } from './use-log-entry';

/** S4 shell: the validated `[entryId]` param and its entry. */
export const useEditEntryScreen = () => {
  const { entryId } = useLocalSearchParams();
  const id = parseEntryId(entryId);
  const query = useLogEntry(id);
  // Shown while there's no entry. An invalid id and a deleted entry are both «مش موجود» (§9.2).
  const status =
    id === null
      ? ('missing' as const)
      : query.isPending
        ? ('pending' as const)
        : query.isError
          ? ('error' as const)
          : ('missing' as const);

  return {
    entry: query.data ?? null,
    status,
    retry: () => void query.refetch(),
    close: () => router.back(),
  };
};
