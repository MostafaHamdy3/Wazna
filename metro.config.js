// Learn more: https://docs.expo.dev/guides/customizing-metro/
const { getDefaultConfig } = require('expo/metro-config');
const { withUniwindConfig } = require('uniwind/metro');

// NOTE: when Sentry is added (Phase 14), replace getDefaultConfig with its Expo Metro helper.
const config = getDefaultConfig(__dirname);

// Uniwind must wrap the final config (outermost).
module.exports = withUniwindConfig(config, {
  cssEntryFile: './src/global.css',
  dtsFile: './src/uniwind-types.d.ts',
});
