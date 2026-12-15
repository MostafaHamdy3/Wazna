import { useMutation, useQueryClient } from '@tanstack/react-query';

import { logger } from '@/shared/lib/logger';

import { logKeys } from '../data/logs.keys';
import { useLogsRepository, type LogEntryPatch, type NewLogEntry } from '../data/logs.repository';
import { useEntryMotionStore } from '../model/entry-motion.store';

/** Logs a food (S1 «أضف للسجل»). Resolves to the new entry id, or null if the food is gone. */
export const useAddLogEntry = () => {
  const repository = useLogsRepository();
  const queryClient = useQueryClient();
  const setAdded = useEntryMotionStore((s) => s.setAdded);

  return useMutation({
    mutationFn: (entry: NewLogEntry) => repository.add(entry),
    onError: (error) => logger.error('logs.add failed', error),
    onSuccess: (id) => {
      setAdded(id);
      return queryClient.invalidateQueries({ queryKey: logKeys.all });
    },
  });
};

/** S4 «احفظ التعديل». Resolves to false when the entry is gone. */
export const useUpdateLogEntry = () => {
  const repository = useLogsRepository();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, patch }: { id: string; patch: LogEntryPatch }) =>
      repository.update(id, patch),
    onError: (error) => logger.error('logs.update failed', error),
    onSettled: () => queryClient.invalidateQueries({ queryKey: logKeys.all }),
  });
};

/** Removes an entry (the undo toast, S4 delete). */
export const useRemoveLogEntry = () => {
  const repository = useLogsRepository();
  const queryClient = useQueryClient();
  const setRemoving = useEntryMotionStore((s) => s.setRemoving);

  return useMutation({
    mutationFn: (id: string) => repository.remove(id),
    onMutate: (id) => setRemoving(id),
    onError: (error) => {
      setRemoving(null);
      logger.error('logs.remove failed', error);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: logKeys.all }),
  });
};
