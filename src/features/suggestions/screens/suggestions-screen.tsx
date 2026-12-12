import { useTranslation } from 'react-i18next';

import { MEAL_TIMES, SUGGESTION_LIMITS } from '@/domain/nutrition';
import { formatInt } from '@/shared/lib/format';
import { Card, ScreenHeader, ScreenScaffold, SegmentedControl, Text } from '@/shared/ui';

import { SuggestionsList } from '../components/suggestions-list';
import { useSuggestionsScreen } from '../hooks/use-suggestions-screen';

/** S7 — All suggestions: what's left today, a meal picker and up to 10 suggestions. */
export const SuggestionsScreen = () => {
  const { t } = useTranslation();
  const screen = useSuggestionsScreen();
  const { state, remaining } = screen;

  return (
    <ScreenScaffold
      testID="suggestions-screen"
      header={
        <ScreenHeader
          backLabel={t('common.back')}
          onBack={screen.back}
          title={t('today.suggestions.screenTitle')}
          testID="suggestions-header"
        />
      }>
      {/* Doesn't depend on the meal: switching meals reloads only the list below. */}
      {remaining && state.status !== 'done' ? (
        <Card tone="warning">
          <Text variant="body" weight="semibold">
            {t('today.suggestions.remaining', {
              kcal: formatInt(remaining.kcal),
              protein: formatInt(remaining.protein),
            })}
          </Text>
        </Card>
      ) : null}
      <SegmentedControl
        options={MEAL_TIMES.map((meal) => ({
          value: meal,
          label: t(`mealTimes.${meal}`),
          testID: `suggestions-meal-${meal}`,
        }))}
        value={screen.mealTime}
        onChange={screen.setMealTime}
        accessibilityLabel={t('today.suggestions.mealPicker')}
      />
      <SuggestionsList
        state={state}
        onRetry={screen.retry}
        onOpenFood={screen.openFood}
        loadingRows={SUGGESTION_LIMITS.card}
      />
    </ScreenScaffold>
  );
};
