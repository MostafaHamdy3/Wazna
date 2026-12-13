import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import { useDebouncedValue } from '@/shared/hooks/use-debounced-value';

import { ONLINE_SOURCES, type OnlineFood, type OnlineSource } from '../model/online-food';
import { parseSearchParam } from '../model/route-params';
import { ONLINE_SEARCH_DEBOUNCE_MS, MIN_S2_QUERY_LENGTH } from '../model/search-limits';
import { searchView, showEnglishTip } from '../model/search-view';
import { useOnlineSearch } from './use-online-search';
import { useOpenOnlineFood } from './use-open-online-food';

/** Toggles a source chip; the last selected one can't be turned off. */
const toggleSource = (selected: OnlineSource[], source: OnlineSource): OnlineSource[] => {
  if (!selected.includes(source))
    return ONLINE_SOURCES.filter((s) => s === source || selected.includes(s));
  return selected.length > 1 ? selected.filter((s) => s !== source) : selected;
};

interface OnlineSearchScreenActions {
  onOpenFood: (id: string) => void;
  onAddOwnFood: () => void;
}

/** S2 state: text (debounced), source chips, the derived view, and actions. */
export const useOnlineSearchScreen = ({ onOpenFood, onAddOwnFood }: OnlineSearchScreenActions) => {
  const params = useLocalSearchParams();
  const [text, setText] = useState(() => parseSearchParam(params.q));
  const [sources, setSources] = useState<OnlineSource[]>([...ONLINE_SOURCES]);
  const debounced = useDebouncedValue(text, ONLINE_SEARCH_DEBOUNCE_MS);
  const active = debounced.trim().length >= MIN_S2_QUERY_LENGTH;
  const { query, result } = useOnlineSearch(debounced, active);
  const openFood = useOpenOnlineFood(onOpenFood);

  return {
    text,
    setText,
    sources,
    toggleSource: (source: OnlineSource) => setSources((s) => toggleSource(s, source)),
    view: searchView({ active, result: result.data, sources }),
    showTip: active && showEnglishTip(query, result.data),
    isRefreshing: result.isFetching && result.isPlaceholderData,
    retry: () => void result.refetch(),
    openFood: (food: OnlineFood) => openFood(food),
    addOwnFood: onAddOwnFood,
    goBack: () => router.back(),
  };
};
