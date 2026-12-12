import { View } from 'react-native';

import { Button, IconButton } from '@/shared/ui';

import { KitSection } from './kit-section';

const noop = () => {};

export const ButtonsSection = () => {
  return (
    <KitSection title="Buttons">
      <Button label="Primary + forward" forwardArrow onPress={noop} />
      <Button label="Secondary" variant="secondary" onPress={noop} />
      <Button label="Ghost" variant="ghost" onPress={noop} />
      <Button label="Destructive" variant="destructive" leadingIcon="trash" onPress={noop} />
      <Button label="Disabled" disabled onPress={noop} />
      <Button label="Loading" loading onPress={noop} />
      <View className="flex-row gap-2">
        <IconButton icon="arrow-left" accessibilityLabel="back" onPress={noop} />
        <IconButton icon="plus" variant="outline" accessibilityLabel="plus" onPress={noop} />
        <IconButton icon="x" variant="plain" accessibilityLabel="close" onPress={noop} />
        <IconButton icon="minus" disabled accessibilityLabel="minus" onPress={noop} />
      </View>
    </KitSection>
  );
};
