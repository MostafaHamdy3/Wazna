import type { glassSizes } from './settings.schema';

export type GlassSize = (typeof glassSizes)[number];

/** The extra caption under some glass sizes in S5-C («شائع»). */
export const glassSizeTag: Partial<Record<GlassSize, 'common'>> = {
  250: 'common',
};
