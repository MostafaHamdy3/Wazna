import { create } from 'zustand';

import { initialDraft, type OnboardingDraft } from './onboarding-draft';

interface OnboardingState extends OnboardingDraft {
  update: (patch: Partial<OnboardingDraft>) => void;
  reset: () => void;
}

/** In-memory draft for O3–O7. Always read with a selector. */
export const useOnboardingStore = create<OnboardingState>()((set) => ({
  ...initialDraft,
  update: (patch) => set(patch),
  reset: () => set(initialDraft),
}));
