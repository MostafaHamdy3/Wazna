import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import type { MealTime } from '@/domain/nutrition';

import type { MealSection } from '../../model/meal-sections';
import { AddToMealButton } from './add-to-meal-button';
import { LogEntryRow } from './log-entry-row';
import { MealTitle } from './meal-title';

interface MealCardProps {
  section: MealSection;
  onAdd: (mealTime: MealTime) => void;
}

/** One meal: title + kcal, its entries, add button. Empty meals get a dashed border. */
export const MealCard = ({ section, onAdd }: MealCardProps) => {
  const { t } = useTranslation();
  const { mealTime, entries, kcal } = section;
  const isEmpty = entries.length === 0;

  return (
    <View
      testID={`meal-${mealTime}`}
      className={`gap-4 rounded-card border bg-surface p-4 ${
        isEmpty ? 'border-dashed border-border' : 'border-border'
      }`}>
      <MealTitle
        mealTime={mealTime}
        kcal={kcal}
        subtitle={
          isEmpty
            ? t(`today.meals.empty.${mealTime}`)
            : t('today.meals.itemsCount', { count: entries.length })
        }
      />
      {isEmpty ? null : (
        <View>
          {entries.map((entry) => (
            <LogEntryRow key={entry.id} entry={entry} />
          ))}
        </View>
      )}
      <AddToMealButton mealTime={mealTime} onPress={() => onAdd(mealTime)} />
    </View>
  );
};
