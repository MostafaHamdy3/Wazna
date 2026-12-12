/** Every MMKV key, all sharing the `wazna.` prefix (§10.3). */
export const storageKeys = {
  profile: 'wazna.profile',
  settings: 'wazna.settings',
  seedVersion: 'wazna.seedVersion',
  usdaRate: 'wazna.usda.rate',
  offRate: 'wazna.off.rate',
  rtlReloadAt: 'wazna.rtlReloadAt',
} as const;
