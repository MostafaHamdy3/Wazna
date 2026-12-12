// https://docs.expo.dev/guides/using-eslint/
const { defineConfig, globalIgnores } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const prettierConfig = require('eslint-config-prettier');

// Icons come only through <Icon name> from @/shared/icons (§18).
const noDirectLucide = {
  group: ['lucide-react-native', 'lucide-react-native/**'],
  message:
    'Use <Icon name="…" /> from @/shared/icons; register new icons in src/shared/icons/registry.ts (§18).',
};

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
            noDirectLucide,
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
            noDirectLucide,
          ],
        },
      ],
    },
  },

  // The icon registry is the only Lucide importer, one icon per path: the package root and
  // 'lucide-react-native/icons' re-export every icon and would bloat the bundle (§18).
  {
    files: ['src/shared/icons/registry.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            { group: ['@/features/*'], message: 'shared/* must not import from features (§4.2).' },
            {
              regex: '^lucide-react-native(/icons)?$',
              allowTypeImports: true,
              message: "Import each icon from 'lucide-react-native/icons/<name>' (§18).",
            },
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
