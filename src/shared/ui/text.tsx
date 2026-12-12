import { Text as RNText, type TextProps as RNTextProps } from 'react-native';

/**
 * Typography primitive (§8 type scale).
 * Arabic (RTL) uses IBM Plex Sans Arabic, English (LTR) uses Source Sans 3 via `ltr:`.
 */
export type TextVariant = 'display' | 'h1' | 'h2' | 'h3' | 'body' | 'body-sm' | 'caption';
export type TextWeight = 'regular' | 'medium' | 'semibold' | 'bold';

const sizeClass: Record<TextVariant, string> = {
  display: 'text-display',
  h1: 'text-h1',
  h2: 'text-h2',
  h3: 'text-h3',
  body: 'text-body',
  'body-sm': 'text-body-sm',
  caption: 'text-caption',
};

const defaultWeight: Record<TextVariant, TextWeight> = {
  display: 'bold',
  h1: 'bold',
  h2: 'semibold',
  h3: 'semibold',
  body: 'regular',
  'body-sm': 'regular',
  caption: 'medium',
};

/** One font-family class per weight: never stack two (the font is the weight). */
const weightClass: Record<TextWeight, string> = {
  regular: 'font-regular ltr:font-en-regular',
  medium: 'font-medium ltr:font-en-medium',
  semibold: 'font-semibold ltr:font-en-semibold',
  bold: 'font-bold ltr:font-en-bold',
};

/**
 * A `text-<color token>` class in `className`. Uniwind doesn't merge conflicting classes:
 * with two text colors the CSS order wins, not the class order, so the default is dropped instead.
 */
const TEXT_COLOR_CLASS =
  /(^|\s)text-(background|foreground|surface(-2)?|muted|border|primary(-foreground|-soft)?|success|warning|danger|kcal|protein|carbs|fat|water)(\s|$)/;

export interface TextProps extends RNTextProps {
  variant?: TextVariant;
  /** Overrides the variant's default weight. */
  weight?: TextWeight;
  className?: string;
}

export const Text = ({ variant = 'body', weight, className, ...rest }: TextProps) => {
  const colorClass = className && TEXT_COLOR_CLASS.test(className) ? '' : 'text-foreground';
  return (
    <RNText
      className={`text-start ${colorClass} ${sizeClass[variant]} ${
        weightClass[weight ?? defaultWeight[variant]]
      } ${className ?? ''}`}
      {...rest}
    />
  );
};
