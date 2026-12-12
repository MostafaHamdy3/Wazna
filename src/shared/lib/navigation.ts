import { I18nManager, Platform } from 'react-native';

/**
 * Stack push animation (§8.1). iOS mirrors its native push in RTL by itself. On Android the
 * system default is a slow fade/zoom, and react-native-screens' slides use fixed physical
 * sides, so pick the side from the layout direction (the app reloads on language change).
 */
export const pushAnimation =
  Platform.OS === 'android' ? (I18nManager.isRTL ? 'ios_from_left' : 'ios_from_right') : 'default';
