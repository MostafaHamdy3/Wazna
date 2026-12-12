import { View } from 'react-native';

import type { SuggestionsState } from '../hooks/use-suggestions';
import { SuggestionRow } from './suggestion-row';
import { SuggestionsStatus } from './suggestions-status';

interface SuggestionsListProps {
  state: SuggestionsState;
  onRetry: () => void;
  onOpenFood: (id: string) => void;
  /** Skeleton rows while loading. */
  loadingRows: number;
}

/**
 * The rows, or the matching status. At most 10 short rows, so a plain map (no FlashList):
 * this list can't grow (§7.3).
 */
export const SuggestionsList = ({
  state,
  onRetry,
  onOpenFood,
  loadingRows,
}: SuggestionsListProps) => {
  if (state.status !== 'ready') {
    return <SuggestionsStatus status={state.status} onRetry={onRetry} rows={loadingRows} />;
  }
  if (state.items.length === 0) {
    return <SuggestionsStatus status="empty" onRetry={onRetry} rows={loadingRows} />;
  }
  return (
    <View className="gap-3">
      {state.items.map((item) => (
        <SuggestionRow key={item.id} item={item} onPress={onOpenFood} />
      ))}
    </View>
  );
};
