import type { ComponentType } from 'react';

// Dev-only (§4). In release builds Metro folds `__DEV__` to false before collecting
// dependencies, so this require (and the whole dev-kit feature) never reaches the bundle.
const KitRoute: ComponentType = __DEV__
  ? // eslint-disable-next-line @typescript-eslint/no-require-imports -- conditional require is what drops the kit from release builds
    (require('@/features/dev-kit') as typeof import('@/features/dev-kit')).KitScreen
  : () => null;

export default KitRoute;
