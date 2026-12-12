import { useTranslation } from 'react-i18next';

import { Text } from '@/shared/ui';

/** Medical disclaimer under the main action (§11.5). */
export const DisclaimerNote = () => {
  const { t } = useTranslation();
  return (
    <Text variant="caption" className="text-center text-muted">
      {t('onboarding.disclaimer')}
    </Text>
  );
};
