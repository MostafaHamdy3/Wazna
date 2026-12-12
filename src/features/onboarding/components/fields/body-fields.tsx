import { View } from 'react-native';

import { HeightField } from './height-field';
import { LiveBmiCard } from './live-bmi-card';
import { WeightField } from './weight-field';

/** O4 fields: height, weight and a live BMI card. Reused by S8. */
export const BodyFields = () => {
  return (
    <View className="gap-4">
      <HeightField />
      <WeightField />
      <LiveBmiCard />
    </View>
  );
};
