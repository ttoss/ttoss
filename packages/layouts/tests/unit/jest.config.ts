import { jestUnitConfig } from '@ttoss/config';

const config = jestUnitConfig({
  setupFilesAfterEnv: ['./setupTests.tsx'],
  testEnvironment: 'jsdom',
  transformIgnorePatterns: ['node_modules/(?!rehype-raw)/'],
  coverageThreshold: {
    global: {
      statements: 97.3,
      branches: 83.3,
      lines: 97.3,
      functions: 92.8,
    },
  },
});

export default config;
