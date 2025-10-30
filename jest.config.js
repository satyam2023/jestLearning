module.exports = {
  preset: 'react-native',
  setupFilesAfterEnv: ['<rootDir>/__tests__/setup/mockAxios.ts'],
  testMatch: ['**/__tests__/**/*.(test|spec).(js|jsx|ts|tsx)'],

  collectCoverage: true,

  // collectCoverageFrom: [
  //   'src/**/*.{js,jsx,ts,tsx}', // all app code
  //   '!src/**/*.d.ts',           // skip type files
  //   '!src/**/index.{js,ts}',    // skip index files
  // ],

  coverageDirectory: 'coverage',

  coverageReporters: ['text', 'lcov', 'json-summary'],

  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80,
    },
  },
};
