import { useState } from 'react';

type Handler<E> = ((event: E) => void) | undefined;

/** Tracks focus for a TextInput while still calling the caller's own handlers. */
export const useFocusState = <E>(onFocus: Handler<E>, onBlur: Handler<E>) => {
  const [focused, setFocused] = useState(false);
  return {
    focused,
    onFocus: (event: E) => {
      setFocused(true);
      onFocus?.(event);
    },
    onBlur: (event: E) => {
      setFocused(false);
      onBlur?.(event);
    },
  };
};
