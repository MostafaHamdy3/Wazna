import { NumberStepper, RulerSlider, Text, TextField } from '@/shared/ui';

import { useInputsDemo } from '../hooks/use-inputs-demo';
import { KitSection } from './kit-section';

const oneDecimal = (v: number) => v.toFixed(1);

export const InputsSection = () => {
  const { age, setAge, weight, setWeight, height, setHeight } = useInputsDemo();

  return (
    <KitSection title="Inputs">
      <TextField label="اسمك (اختياري)" hint="hint" placeholder="أحمد" />
      <TextField label="Error" error="الاسم طويل شوية" defaultValue="xxxxxxxx" />
      <TextField label="Disabled" editable={false} defaultValue="—" unit="كجم" />
      <NumberStepper
        value={age}
        onChange={setAge}
        min={3}
        max={100}
        unit="سنة"
        accessibilityLabel="age"
        incrementLabel="+"
        decrementLabel="-"
      />
      <NumberStepper
        value={weight}
        onChange={setWeight}
        min={10}
        max={250}
        step={0.5}
        format={oneDecimal}
        unit="كجم"
        accessibilityLabel="weight"
        incrementLabel="+"
        decrementLabel="-"
      />
      <Text variant="h2" className="text-center">
        {height}
      </Text>
      <RulerSlider
        value={height}
        onChange={setHeight}
        min={30}
        max={250}
        accessibilityLabel="height"
      />
    </KitSection>
  );
};
