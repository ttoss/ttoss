import fs from 'node:fs';

import { buildLambdaCode } from 'src/deploy/lambda/buildLambdaCode';
import { checkLambdaCodeLoads } from 'src/deploy/lambda/checkLambdaCodeLoads';

const lambdaOutdir = 'tests/dist/checkLambdaCodeLoads';

beforeAll(() => {
  if (fs.existsSync(lambdaOutdir)) {
    fs.rmSync(lambdaOutdir, { recursive: true });
  }
});

test.each(['esm', 'cjs'] as const)(
  'passes for %s code that loads',
  async (lambdaFormat) => {
    const { lambdaEntryOutputs } = await buildLambdaCode({
      lambdaEntryPoints: ['lambda.ts', 'module1/method1.ts'],
      lambdaEntryPointsBaseDir: 'tests/fixtures/lambdaCodeExample',
      lambdaFormat,
      lambdaOutdir: `${lambdaOutdir}/loads-${lambdaFormat}`,
    });

    expect(lambdaEntryOutputs).toHaveLength(2);
    expect(() => {
      return checkLambdaCodeLoads({ lambdaEntryOutputs });
    }).not.toThrow();
  }
);

test.each(['esm', 'cjs'] as const)(
  'stubs a runtime-provided @aws-sdk module missing locally in %s code',
  async (lambdaFormat) => {
    const { lambdaEntryOutputs } = await buildLambdaCode({
      lambdaEntryPoints: ['usesAwsSdk.ts'],
      lambdaEntryPointsBaseDir: 'tests/fixtures/lambdaCodeLoadCheck',
      lambdaFormat,
      lambdaOutdir: `${lambdaOutdir}/sdk-${lambdaFormat}`,
    });

    expect(() => {
      return checkLambdaCodeLoads({ lambdaEntryOutputs });
    }).not.toThrow();
  }
);

test.each(['esm', 'cjs'] as const)(
  'throws with the load error for %s code that throws while loading',
  async (lambdaFormat) => {
    const { lambdaEntryOutputs } = await buildLambdaCode({
      lambdaEntryPoints: ['throwsAtInit.ts'],
      lambdaEntryPointsBaseDir: 'tests/fixtures/lambdaCodeLoadCheck',
      lambdaFormat,
      lambdaOutdir: `${lambdaOutdir}/throws-${lambdaFormat}`,
    });

    expect(() => {
      return checkLambdaCodeLoads({ lambdaEntryOutputs });
    }).toThrow(
      /throwsAtInit\.[cm]js fails to load[\s\S]*lambda code throws while loading/
    );
  }
);
