import { jestUnitConfig } from '@ttoss/config';

export default jestUnitConfig({
  coverageThreshold: {
    global: {
      statements: 99.8,
      branches: 99.4,
      lines: 99.9,
      functions: 99.9,
    },
  },
});
