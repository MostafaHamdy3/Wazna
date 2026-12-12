import { View } from 'react-native';

import type { Profile, TargetsBreakdown } from '@/domain/nutrition';

import { useCalculationSteps } from '../../hooks/use-calculation-steps';
import { CalculationStepRow } from './calculation-step-row';

interface CalculationStepListProps {
  profile: Profile;
  breakdown: TargetsBreakdown;
}

export const CalculationStepList = ({ profile, breakdown }: CalculationStepListProps) => {
  const steps = useCalculationSteps(profile, breakdown);
  return (
    <View className="gap-5 border-t border-border pt-4">
      {steps.map((step, i) => (
        <CalculationStepRow key={step.key} index={i + 1} step={step} />
      ))}
    </View>
  );
};
