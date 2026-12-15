import { create } from 'zustand';

/** How long a toast stays before it hides by itself. */
export const TOAST_DURATION_MS = 4000;

export interface ToastMessage {
  message: string;
  tone?: 'success' | 'danger';
  /** e.g. «تراجع» + its handler. */
  action?: { label: string; onPress: () => void };
  /** Extra space below the toast, so it clears a sticky button above the tab bar. */
  bottomOffset?: number;
}

interface ToastState {
  /** One toast at a time: a new one replaces the current. `id` restarts the timer. */
  current: (ToastMessage & { id: number }) | null;
  show: (toast: ToastMessage) => void;
  hide: (id: number) => void;
}

let nextId = 1;

/** In-memory only (never persisted): the toast shown by <ToastHost>. */
export const useToastStore = create<ToastState>()((set) => ({
  current: null,
  show: (toast) => set({ current: { ...toast, id: nextId++ } }),
  hide: (id) => set((state) => (state.current?.id === id ? { current: null } : state)),
}));

/** Shows a toast from anywhere (mutation callbacks, after navigation). */
export const showToast = (toast: ToastMessage) => useToastStore.getState().show(toast);
