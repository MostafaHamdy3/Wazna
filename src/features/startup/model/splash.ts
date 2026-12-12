import * as SplashScreen from 'expo-splash-screen';

/** Keep the native splash up until the key, stores and DB are ready (§7.7). */
export const keepSplash = () => void SplashScreen.preventAutoHideAsync();

export const hideSplash = () => void SplashScreen.hideAsync();
