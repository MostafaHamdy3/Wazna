import { useTranslation } from 'react-i18next';

import { Text } from '@/shared/ui';

import { useSecondsLeft } from '../hooks/use-seconds-left';

interface RateLimitCountdownProps {
  retryAt: number;
  onDone: () => void;
}

/**
 * «42 ث» until searching is allowed again. Its own component so the per-second tick
 * re-renders only this text, never the results around it.
 */
export const RateLimitCountdown = ({ retryAt, onDone }: RateLimitCountdownProps) => {
  const { t } = useTranslation();
  const seconds = useSecondsLeft(retryAt, onDone);
  return (
    <Text
      variant="body-sm"
      weight="bold"
      className="text-warning"
      accessibilityLabel={t('search.countdownLabel', { count: seconds })}
      testID="online-countdown">
      {t('search.countdown', { count: seconds })}
    </Text>
  );
};
