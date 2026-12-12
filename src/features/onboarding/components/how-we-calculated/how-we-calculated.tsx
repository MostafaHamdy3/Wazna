import { useTranslation } from 'react-i18next';
import { Pressable, View } from 'react-native';

import type { Profile, TargetsBreakdown } from '@/domain/nutrition';
import { useToggle } from '@/shared/hooks/use-toggle';
import { Icon } from '@/shared/icons';
import { Card, Text } from '@/shared/ui';

import { CalculationStepList } from './calculation-step-list';

interface HowWeCalculatedProps {
  profile: Profile;
  breakdown: TargetsBreakdown;
}

/** Expandable «إزاي حسبناها؟»: every formula, step by step, with the user's numbers. */
export const HowWeCalculated = ({ profile, breakdown }: HowWeCalculatedProps) => {
  const { t } = useTranslation();
  const { on: open, toggle } = useToggle();

  return (
    <Card className="gap-3">
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        onPress={toggle}
        className="min-h-11 flex-row items-center gap-2"
        testID="results-how">
        <Icon name="info" size={20} color="primary" />
        <Text variant="body" className="flex-1 font-semibold ltr:font-en-semibold">
          {t('onboarding.results.how.title')}
        </Text>
        <View style={open ? { transform: [{ rotate: '180deg' }] } : undefined}>
          <Icon name="chevron-down" size={20} color="muted" />
        </View>
      </Pressable>
      {/* Mounted only when open, so the steps aren't built while collapsed. */}
      {open ? <CalculationStepList profile={profile} breakdown={breakdown} /> : null}
    </Card>
  );
};
