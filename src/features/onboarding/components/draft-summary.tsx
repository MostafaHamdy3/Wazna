import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Card, Text } from '@/shared/ui';

import { useDraftSummary } from '../hooks/use-draft-summary';

/** O6: the answers so far (name · age, height · weight, activity). */
export const DraftSummary = () => {
  const { t } = useTranslation();
  const summary = useDraftSummary();

  return (
    <Card inset className="gap-3" testID="onboarding-summary">
      <View className="flex-row items-center justify-between gap-2">
        <Text variant="body-sm" className="text-muted">
          {t('onboarding.goal.summaryTitle')}
        </Text>
        <Text variant="body-sm" className="font-semibold ltr:font-en-semibold">
          {summary.who}
        </Text>
      </View>
      <View className="flex-row items-center justify-between gap-2 border-t border-border pt-3">
        <Text variant="body-sm" className="font-semibold ltr:font-en-semibold">
          {summary.body}
        </Text>
        {summary.activity ? (
          <Text variant="body-sm" className="text-primary">
            {summary.activity}
          </Text>
        ) : null}
      </View>
    </Card>
  );
};
