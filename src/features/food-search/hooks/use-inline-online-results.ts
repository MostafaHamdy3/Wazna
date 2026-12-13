import { searchView, showEnglishTip } from '../model/search-view';
import { INLINE_RESULTS_COUNT } from '../model/search-limits';
import type { OnlineFood } from '../model/online-food';
import { useOnlineSearch } from './use-online-search';
import { useOpenOnlineFood } from './use-open-online-food';

/** T2 fallback when the local list has nothing: the first few online results (§13.1). */
export const useInlineOnlineResults = (text: string, onOpenFood: (id: string) => void) => {
  const { query, result } = useOnlineSearch(text, true);
  const view = searchView({ active: true, result: result.data, sources: [] });
  const openFood = useOpenOnlineFood(onOpenFood);

  return {
    view:
      view.kind === 'results'
        ? { ...view, foods: view.foods.slice(0, INLINE_RESULTS_COUNT) }
        : view,
    showTip: showEnglishTip(query, result.data),
    retry: () => void result.refetch(),
    openFood: (food: OnlineFood) => openFood(food),
  };
};
