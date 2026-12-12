import { useState } from 'react';

/** Local demo values for the inputs section. */
export const useInputsDemo = () => {
  const [age, setAge] = useState(25);
  const [weight, setWeight] = useState(80);
  const [height, setHeight] = useState(175);
  return { age, setAge, weight, setWeight, height, setHeight };
};
