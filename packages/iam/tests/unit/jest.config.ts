import { jestUnitConfig } from '@ttoss/config';

export default jestUnitConfig({
  coverageThreshold: {
    global: {
      statements: 99.85,
      branches: 99.55,
      lines: 99.95,
      functions: 99.95,
    },
  },
});
