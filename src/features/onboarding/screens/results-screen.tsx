import { Redirect } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Button } from '@/shared/ui';

import { DisclaimerNote } from '../components/disclaimer-note';
import { HowWeCalculated } from '../components/how-we-calculated/how-we-calculated';
import { OnboardingScaffold } from '../components/onboarding-scaffold';
import { BmiScaleCard } from '../components/results/bmi-scale-card';
import { BmiTile } from '../components/results/bmi-tile';
import { CalculatedBadge } from '../components/results/calculated-badge';
import { CalorieFloorNote } from '../components/results/calorie-floor-note';
import { CalorieHero } from '../components/results/calorie-hero';
import { MacroTiles } from '../components/results/macro-tiles';
import { MinorAgeNote } from '../components/results/minor-age-note';
import { WaterTile } from '../components/results/water-tile';
import { useResults } from '../hooks/use-results';

/** O7 — daily targets. «ابدأ» commits the profile; the root guard then opens the tabs. */
export const ResultsScreen = () => {
  const { t } = useTranslation();
  const results = useResults();
  // The draft is in memory only; if the app was killed mid-flow, start over.
  if (!results) return <Redirect href="/basics" />;
  const { profile, breakdown, targets } = results;

  return (
    <OnboardingScaffold
      headerAccessory={<CalculatedBadge />}
      title={results.title}
      subtitle={results.subtitle}
      footer={
        <>
          <Button
            label={t('onboarding.results.start')}
            forwardArrow
            onPress={results.start}
            testID="results-start"
          />
          <DisclaimerNote />
        </>
      }>
      <MinorAgeNote age={profile.age} />
      <CalorieHero calories={targets.calories} goal={profile.goal} />
      <CalorieFloorNote applied={targets.calorieFloorApplied} sex={profile.sex} />
      <MacroTiles targets={targets} />
      <View className="flex-row gap-3">
        <WaterTile waterMl={targets.waterMl} />
        <BmiTile bmi={targets.bmi} category={targets.bmiCategory} />
      </View>
      <BmiScaleCard bmi={targets.bmi} category={targets.bmiCategory} />
      <HowWeCalculated profile={profile} breakdown={breakdown} />
    </OnboardingScaffold>
  );
};
