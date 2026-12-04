import { jestUnitConfig } from '@ttoss/config';

export default jestUnitConfig({
  coverageThreshold: {
    global: {
      statements: 99.9,
      branches: 99.9,
      lines: 99.9,
      functions: 99.9,
    },
  },
  // pgvector ships ESM only.
  transformIgnorePatterns: ['/node_modules/(?!(\\.pnpm/)?pgvector)'],
});
