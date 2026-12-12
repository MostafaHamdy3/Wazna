// T1 — the suggestions card is composed here so food-log never imports suggestions (§4.2).
import { TodayScreen } from '@/features/food-log';
import { SuggestionsCard } from '@/features/suggestions';

const TodayRoute = () => <TodayScreen suggestions={<SuggestionsCard />} />;

export default TodayRoute;
