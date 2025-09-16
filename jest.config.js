const expoPreset = require('jest-expo/jest-preset');

module.exports = {
  ...expoPreset,
  setupFilesAfterEnv: [
    ...(expoPreset.setupFilesAfterEnv ?? []),
    '@testing-library/jest-native/extend-expect',
  ],
  moduleNameMapper: {
    ...(expoPreset.moduleNameMapper ?? {}),
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  transformIgnorePatterns: [
    ...(expoPreset.transformIgnorePatterns ?? []),
    'node_modules/(?!(@react-native|react-native|react-native-gesture-handler|expo(nent)?|@expo(nent)?|@expo-google-fonts|@unimodules|unimodules|sentry-expo|native-base|react-native-safe-area-context|react-native-svg)/)',
  ],
};
