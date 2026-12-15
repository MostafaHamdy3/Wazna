import { useEffect } from 'react';
import { FadeInDown, FadeOut, LinearTransition } from 'react-native-reanimated';

import { duration, reduceMotion } from '@/shared/ui/motion';

import { useEntryMotionStore } from '../model/entry-motion.store';

const entering = FadeInDown.duration(duration.slow).reduceMotion(reduceMotion);
const exiting = FadeOut.duration(duration.base).reduceMotion(reduceMotion);
const layout = LinearTransition.duration(duration.base).reduceMotion(reduceMotion);

/** Row animations for a log entry: in when just added, out when deleted, siblings slide. */
export const useEntryMotion = (id: string) => {
  const isAdded = useEntryMotionStore((s) => s.addedId === id);
  const isRemoving = useEntryMotionStore((s) => s.removingId === id);
  const setAdded = useEntryMotionStore((s) => s.setAdded);

  // `entering` is read when the row mounts; forget the id so a later mount doesn't replay it.
  useEffect(() => {
    if (isAdded) setAdded(null);
  }, [isAdded, setAdded]);

  return {
    entering: isAdded ? entering : undefined,
    exiting: isRemoving ? exiting : undefined,
    layout,
  };
};
