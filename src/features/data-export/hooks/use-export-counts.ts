import { useQuery } from '@tanstack/react-query';

import { useBackupRepository } from '../data/backup.repository';
import { dataExportKeys } from '../data/data-export.keys';

/**
 * Row counts for S9. Unlike other local queries it isn't invalidated by every write in the app:
 * the default staleTime (0) refetches it each time the sheet opens, which is when it's read.
 */
export const useExportCounts = () => {
  const repository = useBackupRepository();
  return useQuery({ queryKey: dataExportKeys.counts, queryFn: repository.counts });
};
