import { useState } from 'react';

import {
  gramsForServings,
  initialAmount,
  parseGrams,
  type AmountMode,
} from '../model/food-amount';

/**
 * Amount editor (S1, S4): servings (0.5 steps, default 1) or typed grams. `initialGrams`
 * starts from an amount already logged (S4). Switching to grams starts from the current
 * servings' weight. `grams` is null while the typed value is invalid.
 */
export const useFoodAmount = (servingG: number, initialGrams?: number) => {
  const [initial] = useState(() => initialAmount(servingG, initialGrams));
  const [mode, setMode] = useState<AmountMode>(initial.mode);
  const [servings, setServings] = useState<number>(initial.servings);
  const [gramsText, setGramsText] = useState(initial.gramsText);
  const servingsGrams = gramsForServings(servings, servingG);

  const changeMode = (next: AmountMode) => {
    if (next === 'grams' && mode !== 'grams') setGramsText(String(servingsGrams));
    setMode(next);
  };

  const grams = mode === 'servings' ? servingsGrams : parseGrams(gramsText);

  return {
    mode,
    changeMode,
    servings,
    setServings,
    servingsGrams,
    gramsText,
    setGramsText,
    grams,
    gramsInvalid: mode === 'grams' && grams === null,
  };
};

export type FoodAmount = ReturnType<typeof useFoodAmount>;
