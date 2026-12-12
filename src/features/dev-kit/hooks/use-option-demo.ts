import { useState } from 'react';

export type DemoOption = 'a' | 'b';

/** Local selection for the option-cards demo. */
export const useOptionDemo = () => {
  const [option, setOption] = useState<DemoOption>('a');
  return { option, select: setOption };
};
