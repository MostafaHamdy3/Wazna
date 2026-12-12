import { useTranslation } from 'react-i18next';

import { Text } from '@/shared/ui';

import { typeScale } from '../model/kit-constants';
import { KitSection } from './kit-section';

export const TypeScaleSection = () => {
  const { t } = useTranslation();
  return (
    <KitSection title="Type scale">
      {typeScale.map((variant) => (
        <Text key={variant} variant={variant}>
          {variant} · {t('common.appName')} 2,710 {t('units.kcal')}
        </Text>
      ))}
    </KitSection>
  );
};
