import Animated from 'react-native-reanimated';

import { PressableScale, Text } from '@/shared/ui';

import { useEntryMotion } from '../../hooks/use-entry-motion';
import { useEntryRow } from '../../hooks/use-entry-row';
import type { LogEntry } from '../../model/log-entry';

interface LogEntryRowProps {
  entry: LogEntry;
}

/** One logged food inside a meal card. Tap → S4 (edit / delete). */
export const LogEntryRow = ({ entry }: LogEntryRowProps) => {
  const row = useEntryRow(entry);
  const motion = useEntryMotion(entry.id);
  return (
    <Animated.View entering={motion.entering} exiting={motion.exiting} layout={motion.layout}>
      <PressableScale
        accessibilityRole="button"
        accessibilityLabel={`${row.name}, ${row.amount}, ${row.kcal}`}
        accessibilityHint={row.editHint}
        onPress={row.open}
        testID={`entry-${entry.id}`}
        className="min-h-11 flex-row items-center gap-3 border-t border-border py-3 active:opacity-70">
        <Text variant="body-sm" className="flex-1">
          {row.name}{' '}
          <Text variant="body-sm" className="text-muted">
            ({row.amount})
          </Text>
        </Text>
        <Text variant="body-sm" weight="semibold">
          {row.kcal}
        </Text>
      </PressableScale>
    </Animated.View>
  );
};
