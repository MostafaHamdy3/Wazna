import type { TFunction } from 'i18next';

import {
  FAT_SHARE,
  KCAL_PER_G,
  WATER_ML_PER_KG,
  type Profile,
  type TargetsBreakdown,
} from '@/domain/nutrition';
import { formatInt, formatNumber } from '@/shared/lib/format';
import type { Tone } from '@/shared/ui';

import { bmiTone } from './bmi-visuals';

export interface CalculationStep {
  key: 'bmr' | 'tdee' | 'calories' | 'protein' | 'fat' | 'carbs' | 'water' | 'bmi';
  tone: Tone;
  title: string;
  explain: string;
  /** The formula in words, one token per item. */
  formula: string[];
  /** The same formula with the user's numbers. */
  math: string[];
  result: string[];
  note?: string;
}

/** Up to 2 decimals, Western digits. */
const n = (v: number) => formatNumber(Math.round(v * 100) / 100);
const signed = (v: number) => [v >= 0 ? '+' : '−', String(Math.abs(v))];

/**
 * Every calculation behind the O7 targets (§11.2), with the user's own numbers.
 * Pure: the translator is passed in, so it can be unit-tested.
 */
export const buildCalculationSteps = (
  profile: Profile,
  breakdown: TargetsBreakdown,
  t: TFunction,
): CalculationStep[] => {
  const tg = breakdown.targets;
  const { weightKg: w, heightCm: h, age, sex, goal } = profile;
  const m = h / 100;
  const adj = breakdown.goalAdjustment;
  const fatPct = Math.round(breakdown.fatShare * 100);
  const pf = String(KCAL_PER_G.protein);
  const cf = String(KCAL_PER_G.carbs);
  const ff = String(KCAL_PER_G.fat);
  const water = String(WATER_ML_PER_KG);
  // Units in the math box are the same (English) in both languages, by owner request.
  const kcal = t('onboarding.results.how.unit.kcal');
  const g = t('onboarding.results.how.unit.g');
  const ml = t('onboarding.results.how.unit.ml');
  const v = {
    weight: t('onboarding.results.how.vars.weight'),
    height: t('onboarding.results.how.vars.height'),
    heightM: t('onboarding.results.how.vars.heightM'),
    age: t('onboarding.results.how.vars.age'),
    factor: t('onboarding.results.how.vars.activityFactor'),
    refWeight: t('onboarding.results.how.vars.refWeight'),
    proteinFactor: t('onboarding.results.how.vars.proteinFactor'),
    calories: t('onboarding.results.how.vars.calories'),
    protein: t('onboarding.results.how.vars.protein'),
    fat: t('onboarding.results.how.vars.fat'),
  };
  const sexConstant = sex === 'male' ? signed(5) : signed(-161);
  const goalOp = adj === 0 ? [] : signed(adj);

  return [
    {
      key: 'bmr',
      tone: 'kcal',
      title: t('onboarding.results.how.bmr.title'),
      explain: t(`onboarding.results.how.bmr.explain.${sex}`),
      formula: [
        '10',
        '×',
        v.weight,
        '+',
        '6.25',
        '×',
        v.height,
        '−',
        '5',
        '×',
        v.age,
        ...sexConstant,
      ],
      math: ['10', '×', n(w), '+', '6.25', '×', n(h), '−', '5', '×', String(age), ...sexConstant],
      result: [n(tg.bmr), kcal],
    },
    {
      key: 'tdee',
      tone: 'kcal',
      title: t('onboarding.results.how.tdee.title'),
      explain: t('onboarding.results.how.tdee.explain', {
        activity: t(`activity.${profile.activity}.adjective`),
      }),
      formula: ['BMR', '×', v.factor],
      math: [n(tg.bmr), '×', n(breakdown.activityFactor)],
      result: [n(tg.tdee), kcal],
    },
    {
      key: 'calories',
      tone: 'kcal',
      title: t('onboarding.results.how.calories.title'),
      explain: t(`onboarding.results.how.calories.explain.${goal}`),
      formula: ['TDEE', ...goalOp],
      math: [n(tg.tdee), ...goalOp],
      result: [formatInt(tg.calories), kcal],
      note:
        breakdown.calorieFloor !== null
          ? t('onboarding.results.how.calories.floor', {
              value: n(tg.tdee + adj),
              floor: formatInt(breakdown.calorieFloor),
            })
          : t('onboarding.results.how.calories.rounding'),
    },
    {
      key: 'protein',
      tone: 'protein',
      title: t('onboarding.results.how.protein.title'),
      explain: t('onboarding.results.how.protein.explain', {
        factor: n(breakdown.proteinFactor),
      }),
      formula: [breakdown.usesReferenceWeight ? v.refWeight : v.weight, '×', v.proteinFactor],
      math: [n(breakdown.proteinWeightKg), '×', n(breakdown.proteinFactor)],
      result: [formatInt(tg.proteinG), g],
      note: breakdown.usesReferenceWeight
        ? t('onboarding.results.how.protein.reference', {
            bmi: tg.bmi.toFixed(1),
            m: n(m),
            ref: n(breakdown.proteinWeightKg),
          })
        : undefined,
    },
    {
      key: 'fat',
      tone: 'fat',
      title: t('onboarding.results.how.fat.title'),
      explain: t('onboarding.results.how.fat.explain', { pct: fatPct }),
      formula: [v.calories, '×', `${fatPct}%`, '÷', ff],
      math: [formatInt(tg.calories), '×', `${fatPct}%`, '÷', ff],
      result: [formatInt(tg.fatG), g],
      note:
        breakdown.fatShare < FAT_SHARE.default
          ? t('onboarding.results.how.fat.lowered')
          : undefined,
    },
    {
      key: 'carbs',
      tone: 'carbs',
      title: t('onboarding.results.how.carbs.title'),
      explain: t('onboarding.results.how.carbs.explain'),
      formula: ['(', v.calories, '−', v.protein, '×', pf, '−', v.fat, '×', ff, ')', '÷', cf],
      math: [
        '(',
        formatInt(tg.calories),
        '−',
        String(tg.proteinG),
        '×',
        pf,
        '−',
        String(tg.fatG),
        '×',
        ff,
        ')',
        '÷',
        cf,
      ],
      result: [formatInt(tg.carbsG), g],
    },
    {
      key: 'water',
      tone: 'water',
      title: t('onboarding.results.how.water.title'),
      explain: t('onboarding.results.how.water.explain'),
      formula: [v.weight, '×', water],
      math: [n(w), '×', water],
      result: [formatInt(tg.waterMl), ml],
      note: t('onboarding.results.how.water.rounding', { raw: formatInt(w * WATER_ML_PER_KG) }),
    },
    {
      key: 'bmi',
      tone: bmiTone[tg.bmiCategory],
      title: t('onboarding.results.how.bmi.title'),
      explain: t('onboarding.results.how.bmi.explain'),
      formula: [v.weight, '÷', '(', v.heightM, ')²'],
      math: [n(w), '÷', '(', n(m), ')²'],
      result: [tg.bmi.toFixed(1)],
      note: t('onboarding.results.how.bmi.ranges'),
    },
  ];
};
