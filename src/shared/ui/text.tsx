import { Text as RNText, type TextProps as RNTextProps } from 'react-native';

import { textClass, type TextVariant, type TextWeight } from './text-class';

export type { TextVariant, TextWeight };

export interface TextProps extends RNTextProps {
  variant?: TextVariant;
  /** Overrides the variant's default weight. */
  weight?: TextWeight;
  className?: string;
}

/**
 * Typography primitive (§8 type scale).
 * Arabic (RTL) uses IBM Plex Sans Arabic, English (LTR) uses Source Sans 3 via `ltr:`.
 */
export const Text = ({ variant = 'body', weight, className, ...rest }: TextProps) => (
  <RNText className={`text-start ${textClass(variant, weight, className)}`} {...rest} />
);
