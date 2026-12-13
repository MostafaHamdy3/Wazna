import { OnlineSearchScreen } from '@/features/food-search';
import { useOnlineSearchNavigation } from '@/features/foods';

/** S2 — `/food/online-search?q=&mealTime=&date=`. Composes S2 with the foods routes (§4.2). */
const OnlineSearchRoute = () => {
  const navigation = useOnlineSearchNavigation();
  return (
    <OnlineSearchScreen onOpenFood={navigation.onOpenFood} onAddOwnFood={navigation.onAddOwnFood} />
  );
};

export default OnlineSearchRoute;
