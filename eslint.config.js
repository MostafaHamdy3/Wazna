// https://docs.expo.dev/guides/using-eslint/
const { defineConfig, globalIgnores } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const prettierConfig = require('eslint-config-prettier');

module.exports = defineConfig([
  globalIgnores([
    'dist/*',
    'web-build/*',
    '.expo/*',
    'android/*',
    'ios/*',
    'coverage/*',
    'src/uniwind-types.d.ts',
  ]),
  expoConfig,
  // Turns off formatting rules that conflict with Prettier (Prettier owns formatting).
  prettierConfig,

  // Global rules (§5.4)
  {
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@/features/*/*'],
              message: 'Import other features only via their public API: @/features/<name>',
            },
          ],
        },
      ],
      'no-console': ['error', { allow: ['warn', 'error'] }],
    },
  },

  // domain/* is pure TypeScript: no React, RN, Expo, storage, network or i18n.
  {
    files: ['src/domain/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '@/features/*',
                '@/shared/*',
                'react',
                'react-*',
                'expo',
                'expo-*',
                'i18next',
              ],
              message: 'domain/* must stay pure TypeScript (§4.2).',
            },
          ],
        },
      ],
    },
  },

  // shared/* must not depend on features.
  {
    files: ['src/shared/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            { group: ['@/features/*'], message: 'shared/* must not import from features (§4.2).' },
          ],
        },
      ],
    },
  },

  // Node config files
  {
    files: ['*.config.js', 'scripts/**'],
    rules: { 'no-console': 'off' },
  },
]);
