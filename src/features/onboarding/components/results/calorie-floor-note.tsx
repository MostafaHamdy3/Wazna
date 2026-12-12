import { useTranslation } from 'react-i18next';

import { CALORIE_FLOOR, type Sex } from '@/domain/nutrition';
import { formatInt } from '@/shared/lib/format';
import { Banner } from '@/shared/ui';

interface CalorieFloorNoteProps {
  applied: boolean;
  sex: Sex;
}

/** Explains that calories were raised to the safe minimum (§11.2 step 3). */
export const CalorieFloorNote = ({ applied, sex }: CalorieFloorNoteProps) => {
  const { t } = useTranslation();
  if (!applied) return null;
  return (
    <Banner
      tone="protein"
      icon="info"
      message={t('onboarding.results.floorNote', { floor: formatInt(CALORIE_FLOOR[sex]) })}
      testID="results-floor-note"
    />
  );
};
