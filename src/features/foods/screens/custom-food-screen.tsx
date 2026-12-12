import { useTranslation } from 'react-i18next';

import { ScreenHeader, ScreenScaffold } from '@/shared/ui';

import { CustomFoodForm } from '../components/custom/custom-food-form';
import { FoodDetailsStatus } from '../components/details/food-details-status';
import { useCustomFoodScreen } from '../hooks/use-custom-food-screen';

/** S3 — Add your own food (or edit one with `?id=`). */
export const CustomFoodScreen = () => {
  const { t } = useTranslation();
  const screen = useCustomFoodScreen();

  if (screen.status === 'ready') {
    return <CustomFoodForm id={screen.id} initial={screen.initial} onBack={screen.goBack} />;
  }

  return (
    <ScreenScaffold header={<ScreenHeader backLabel={t('common.back')} onBack={screen.goBack} />}>
      <FoodDetailsStatus status={screen.status} onRetry={screen.retry} />
    </ScreenScaffold>
  );
};
