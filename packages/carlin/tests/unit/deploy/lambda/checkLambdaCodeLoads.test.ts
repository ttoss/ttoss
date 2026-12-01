import fs from 'node:fs';

import { buildLambdaCode } from 'src/deploy/lambda/buildLambdaCode';

const lambdaOutdir = 'tests/dist/checkLambdaCodeLoads';

beforeAll(() => {
  if (fs.existsSync(lambdaOutdir)) {
    fs.rmSync(lambdaOutdir, { recursive: true });
  }
});

test.each(['esm', 'cjs'] as const)(
  'builds %s code that loads',
  async (lambdaFormat) => {
    await expect(
      buildLambdaCode({
        lambdaEntryPoints: ['lambda.ts', 'module1/method1.ts'],
        lambdaEntryPointsBaseDir: 'tests/fixtures/lambdaCodeExample',
        lambdaFormat,
        lambdaOutdir: `${lambdaOutdir}/loads-${lambdaFormat}`,
      })
    ).resolves.toBeUndefined();
  }
);

test.each(['esm', 'cjs'] as const)(
  'stubs a runtime-provided @aws-sdk module missing locally in %s code',
  async (lambdaFormat) => {
    await expect(
      buildLambdaCode({
        lambdaEntryPoints: ['usesAwsSdk.ts'],
        lambdaEntryPointsBaseDir: 'tests/fixtures/lambdaCodeLoadCheck',
        lambdaFormat,
        lambdaOutdir: `${lambdaOutdir}/sdk-${lambdaFormat}`,
      })
    ).resolves.toBeUndefined();
  }
);

test.each(['esm', 'cjs'] as const)(
  'fails the build with the load error for %s code that throws while loading',
  async (lambdaFormat) => {
    await expect(
      buildLambdaCode({
        lambdaEntryPoints: ['throwsAtInit.ts'],
        lambdaEntryPointsBaseDir: 'tests/fixtures/lambdaCodeLoadCheck',
        lambdaFormat,
        lambdaOutdir: `${lambdaOutdir}/throws-${lambdaFormat}`,
      })
    ).rejects.toThrow(
      /throwsAtInit\.[cm]js fails to load[\s\S]*lambda code throws while loading/
    );
  }
);
