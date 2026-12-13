import type { LogTarget } from './route-params';

/** Only the defined parts of the log target, as route params. */
const targetParams = ({ mealTime, date }: LogTarget) => ({
  ...(mealTime ? { mealTime } : {}),
  ...(date ? { date } : {}),
});

/** S1 for a food; the meal/day chosen on T1 travels with it. */
export const foodDetailsHref = (id: string, target: LogTarget) =>
  ({ pathname: '/food/[id]', params: { id, ...targetParams(target) } }) as const;

/** S3: create, or edit when `id` is given. */
export const customFoodHref = (id?: string) =>
  ({ pathname: '/food/create', params: id ? { id } : {} }) as const;

/** S2 with the current search text; the meal/day chosen on T1 travels on to S1. */
export const onlineSearchHref = (q: string, target: LogTarget) =>
  ({
    pathname: '/food/online-search',
    params: { ...(q ? { q } : {}), ...targetParams(target) },
  }) as const;
