import { jestUnitConfig } from '@ttoss/config';

export default jestUnitConfig({
  // camelcase-keys and its dependencies ship ESM only.
  transformIgnorePatterns: [
    '/node_modules/(?!(\\.pnpm/)?(camelcase-keys|camelcase|map-obj|quick-lru)[@/])',
  ],
  coverageThreshold: {
    global: {
      statements: 87.6,
      branches: 94.5,
      lines: 87.6,
      functions: 95.2,
    },
  },
});
