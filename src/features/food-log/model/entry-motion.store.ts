import { create } from 'zustand';

interface EntryMotionState {
  /** The entry just logged: its row fades in once. */
  addedId: string | null;
  /** The entry being removed: its row fades out. */
  removingId: string | null;
  setAdded: (id: string | null) => void;
  setRemoving: (id: string | null) => void;
}

/**
 * Which log row may animate (§8.1). Rows also mount and unmount when the day changes or the
 * list recycles, and those must not animate.
 */
export const useEntryMotionStore = create<EntryMotionState>()((set) => ({
  addedId: null,
  removingId: null,
  setAdded: (addedId) => set({ addedId }),
  setRemoving: (removingId) => set({ removingId }),
}));
