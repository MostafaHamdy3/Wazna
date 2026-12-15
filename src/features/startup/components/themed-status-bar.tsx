import { StatusBar } from 'expo-status-bar';
import { useUniwind } from 'uniwind';

/** Clock and status icons that contrast with the app's theme, which can differ from the phone's. */
export const ThemedStatusBar = () => {
  const { theme } = useUniwind();
  return <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />;
};
