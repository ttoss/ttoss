import { jestUnitConfig } from '@ttoss/config';

export default jestUnitConfig({
  coverageThreshold: {
    global: {
      statements: 99.9,
      branches: 99.6,
      lines: 99.99,
      functions: 99.99,
    },
  },
});
