import { useState } from 'react';

/** Boolean state with a stable-looking toggle (expanders, switches). */
export const useToggle = (initial = false) => {
  const [on, setOn] = useState(initial);
  return { on, toggle: () => setOn((value) => !value) };
};
