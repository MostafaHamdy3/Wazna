import { View } from 'react-native';

import { Text } from '@/shared/ui';

import { ltrStyle } from './ltr-style';

interface MathLineProps {
  tokens: string[];
  result?: string[];
  variant: 'caption' | 'body-sm';
  className?: string;
  resultClassName?: string;
}

/** LRM on both sides pins each token left-to-right, so brackets never mirror in RTL. */
const pin = (s: string) => `‎${s}‎`;

/** One left-to-right formula line, built from separate tokens so bidi can't reorder it. */
export const MathLine = ({
  tokens,
  result,
  variant,
  className = '',
  resultClassName = '',
}: MathLineProps) => {
  return (
    <View style={ltrStyle} className="flex-row flex-wrap items-baseline gap-x-1.5">
      {tokens.map((token, i) => (
        <Text key={i} variant={variant} className={className}>
          {pin(token)}
        </Text>
      ))}
      {result ? (
        <>
          <Text variant={variant} className="text-muted">
            {pin('=')}
          </Text>
          {result.map((token, i) => (
            <Text
              key={`r${i}`}
              variant={variant}
              className={`font-semibold ltr:font-en-semibold ${resultClassName}`}>
              {pin(token)}
            </Text>
          ))}
        </>
      ) : null}
    </View>
  );
};
