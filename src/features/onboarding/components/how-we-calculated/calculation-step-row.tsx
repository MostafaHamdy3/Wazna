import { View } from 'react-native';

import { Text, tintBg, toneText } from '@/shared/ui';

import type { CalculationStep } from '../../model/calculation-steps';
import { ltrStyle } from './ltr-style';
import { MathLine } from './math-line';

interface CalculationStepRowProps {
  index: number;
  step: CalculationStep;
}

/** One numbered step: title, explanation, formula box, optional note. */
export const CalculationStepRow = ({ index, step }: CalculationStepRowProps) => {
  return (
    <View className="gap-2" testID={`results-how-${step.key}`}>
      <View className="flex-row items-center gap-2">
        <View className={`size-6 items-center justify-center rounded-chip ${tintBg[step.tone]}`}>
          <Text variant="caption" className={toneText[step.tone]}>
            {index}
          </Text>
        </View>
        <Text
          variant="body-sm"
          className={`flex-1 font-semibold ltr:font-en-semibold ${toneText[step.tone]}`}>
          {step.title}
        </Text>
      </View>
      <Text variant="caption" className="text-muted">
        {step.explain}
      </Text>
      <View style={ltrStyle} className="gap-1.5 rounded-control bg-surface-2 px-3 py-2.5">
        <MathLine tokens={step.formula} className="text-muted" variant="caption" />
        <MathLine
          tokens={step.math}
          result={step.result}
          resultClassName={toneText[step.tone]}
          variant="body-sm"
        />
      </View>
      {step.note ? (
        <Text variant="caption" className="text-muted">
          {step.note}
        </Text>
      ) : null}
    </View>
  );
};
