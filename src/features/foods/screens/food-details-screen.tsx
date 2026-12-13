import { useTranslation } from 'react-i18next';

import { AmountCard, MealPicker } from '@/features/food-log';
import { Button, ScreenHeader, ScreenScaffold } from '@/shared/ui';

import { DeleteFoodDialog } from '../components/delete-food-dialog';
import { FoodDetailsActions } from '../components/details/food-details-actions';
import { FoodDetailsStatus } from '../components/details/food-details-status';
import { FoodHero } from '../components/details/food-hero';
import { NutritionCard } from '../components/details/nutrition-card';
import { useDeleteFoodFlow } from '../hooks/use-delete-food-flow';
import { useFoodDetailsScreen } from '../hooks/use-food-details-screen';
import { servingLabel } from '../model/food-display';

/** S1 — Food details: amount, live macros, meal, «أضف للسجل» (+ «احفظ في أكلاتي» for online foods). */
export const FoodDetailsScreen = () => {
  const { t } = useTranslation();
  const screen = useFoodDetailsScreen();
  const deletion = useDeleteFoodFlow(screen.food?.id ?? null);
  const food = screen.food;

  return (
    <ScreenScaffold
      testID="food-details"
      header={
        <ScreenHeader
          backLabel={t('common.back')}
          onBack={screen.goBack}
          testID="food-header"
          actions={
            food ? (
              <FoodDetailsActions
                isFavorite={food.isFavorite}
                showFavorite={!screen.isUnsavedOnline}
                onToggleFavorite={screen.toggleFavorite}
                editable={screen.canEdit}
                onEdit={screen.edit}
                onDelete={deletion.ask}
              />
            ) : null
          }
        />
      }
      footer={
        food ? (
          <>
            <Button
              label={screen.addLabel}
              leadingIcon="plus"
              onPress={screen.add}
              disabled={!screen.canAdd}
              loading={screen.isAdding}
              testID="food-add"
            />
            {screen.isUnsavedOnline ? (
              <Button
                label={t('food.details.saveToMine')}
                variant="secondary"
                leadingIcon="heart"
                onPress={screen.saveToMine}
                disabled={!screen.canAdd}
                loading={screen.isSaving}
                testID="food-save-online"
              />
            ) : null}
          </>
        ) : null
      }>
      {food ? (
        <>
          <FoodHero food={food} language={screen.language} />
          <AmountCard amount={screen.amount} servingLabel={servingLabel(food, screen.language)} />
          <NutritionCard macros={screen.macros} />
          <MealPicker
            title={t('food.details.mealTitle')}
            value={screen.mealTime}
            onChange={screen.setMealTime}
          />
        </>
      ) : (
        <FoodDetailsStatus
          status={screen.status === 'success' ? 'missing' : screen.status}
          onRetry={screen.retry}
        />
      )}
      <DeleteFoodDialog
        visible={deletion.confirming}
        loading={deletion.isDeleting}
        onConfirm={deletion.confirm}
        onCancel={deletion.cancel}
      />
    </ScreenScaffold>
  );
};
