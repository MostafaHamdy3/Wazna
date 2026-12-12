import { Pressable } from 'react-native';

import { Text } from '@/shared/ui';

import { useEntryRow } from '../../hooks/use-entry-row';
import type { LogEntry } from '../../model/log-entry';

interface LogEntryRowProps {
  entry: LogEntry;
}

/** One logged food inside a meal card. Tap → S4 (edit / delete). */
export const LogEntryRow = ({ entry }: LogEntryRowProps) => {
  const row = useEntryRow(entry);
  return (
    <Pressable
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
    </Pressable>
  );
};
