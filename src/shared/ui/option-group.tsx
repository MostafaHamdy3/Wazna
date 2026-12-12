import type { ReactNode } from 'react';
import { View } from 'react-native';

import { OptionCard } from './option-card';

export interface OptionView {
  title: string;
  subtitle?: string;
  leading?: ReactNode;
  testID?: string;
}

export interface OptionGroupProps<T extends string> {
  options: readonly T[];
  value: T | undefined | null;
  onChange: (value: T) => void;
  /** row = stacked list. tile = side-by-side tiles. */
  layout?: 'row' | 'tile';
  /** What each option shows; `selected` lets the leading visual react to selection. */
  describe: (option: T, selected: boolean, index: number) => OptionView;
}

/** Single-choice group of OptionCards with radiogroup semantics. */
export const OptionGroup = <T extends string>({
  options,
  value,
  onChange,
  layout = 'row',
  describe,
}: OptionGroupProps<T>) => {
  return (
    <View accessibilityRole="radiogroup" className={layout === 'tile' ? 'flex-row gap-3' : 'gap-3'}>
      {options.map((option, index) => {
        const selected = value === option;
        const view = describe(option, selected, index);
        return (
          <OptionCard
            key={option}
            layout={layout}
            title={view.title}
            subtitle={view.subtitle}
            leading={view.leading}
            selected={selected}
            onPress={() => onChange(option)}
            testID={view.testID}
          />
        );
      })}
    </View>
  );
};
