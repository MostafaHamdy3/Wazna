// Dev-only UI kit (§5.3): tokens + every shared component, in both themes and directions.
// Not user-facing: demo labels are literals on purpose. Guarded by __DEV__ in the root layout.
import { ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text } from '@/shared/ui';

import { ButtonsSection } from '../components/buttons-section';
import { ChipsSection } from '../components/chips-section';
import { DbStatus } from '../components/db-status';
import { FiltersSection } from '../components/filters-section';
import { IconsSection } from '../components/icons-section';
import { InputsSection } from '../components/inputs-section';
import { OptionCardsSection } from '../components/option-cards-section';
import { PreferencesSection } from '../components/preferences-section';
import { RingSection } from '../components/ring-section';
import { StatesSection } from '../components/states-section';
import { TokensSection } from '../components/tokens-section';
import { TypeScaleSection } from '../components/type-scale-section';

export const KitScreen = () => {
  const insets = useSafeAreaInsets();
  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerClassName="gap-4 px-5"
      contentContainerStyle={{ paddingTop: insets.top + 16, paddingBottom: insets.bottom + 24 }}>
      <Text variant="h1">UI kit</Text>
      <DbStatus />
      <PreferencesSection />
      <ButtonsSection />
      <ChipsSection />
      <OptionCardsSection />
      <InputsSection />
      <FiltersSection />
      <RingSection />
      <StatesSection />
      <IconsSection />
      <TypeScaleSection />
      <TokensSection />
    </ScrollView>
  );
};
