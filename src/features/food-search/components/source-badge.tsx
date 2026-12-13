import { useTranslation } from 'react-i18next';

import { Chip, type Tone } from '@/shared/ui';

import type { OnlineSource } from '../model/online-food';

const SOURCE_TONE: Record<OnlineSource, Tone> = { usda: 'protein', off: 'warning' };

interface SourceBadgeProps {
  source: OnlineSource;
}

/** «USDA» / «Open Food Facts» badge on results and on S1. */
export const SourceBadge = ({ source }: SourceBadgeProps) => {
  const { t } = useTranslation();
  return <Chip label={t(`search.badge.${source}`)} tone={SOURCE_TONE[source]} icon="cloud" />;
};
