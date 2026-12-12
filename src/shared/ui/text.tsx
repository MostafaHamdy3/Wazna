import { Text as RNText, type TextProps as RNTextProps } from 'react-native';

/**
 * Typography primitive (§8 type scale). Phase 3 extends this; keep the variant map here.
 * Arabic (RTL) uses IBM Plex Sans Arabic, English (LTR) uses Source Sans 3 via `ltr:`.
 */
export type TextVariant = 'display' | 'h1' | 'h2' | 'h3' | 'body' | 'body-sm' | 'caption';

const variantClass: Record<TextVariant, string> = {
  display: 'text-display font-bold ltr:font-en-bold',
  h1: 'text-h1 font-bold ltr:font-en-bold',
  h2: 'text-h2 font-semibold ltr:font-en-semibold',
  h3: 'text-h3 font-semibold ltr:font-en-semibold',
  body: 'text-body font-regular ltr:font-en-regular',
  'body-sm': 'text-body-sm font-regular ltr:font-en-regular',
  caption: 'text-caption font-medium ltr:font-en-medium',
};

export interface TextProps extends RNTextProps {
  variant?: TextVariant;
  className?: string;
}

export const Text = ({ variant = 'body', className, ...rest }: TextProps) => {
  return (
    <RNText
      className={`text-start text-foreground ${variantClass[variant]} ${className ?? ''}`}
      {...rest}
    />
  );
};
