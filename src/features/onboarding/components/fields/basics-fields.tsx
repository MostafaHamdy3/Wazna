import { View } from 'react-native';

import { AgeField } from './age-field';
import { NameField } from './name-field';
import { SexField } from './sex-field';

/** O3 fields: name, sex, age. Reused by S8 inside one FormProvider. */
export const BasicsFields = () => {
  return (
    <View className="gap-6">
      <NameField />
      <SexField />
      <AgeField />
    </View>
  );
};
