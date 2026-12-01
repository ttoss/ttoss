import { buildLambdaCode } from 'src/deploy/lambda/buildLambdaCode';
import { deployLambdaCode } from 'src/deploy/lambda/deployLambdaCode';
import { deployLambdaLayers } from 'src/deploy/lambda/deployLambdaLayers';
import { uploadCodeToS3 } from 'src/deploy/lambda/uploadCodeToS3';

jest.mock('src/deploy/lambda/buildLambdaCode', () => {
  return { buildLambdaCode: jest.fn() };
});

jest.mock('src/deploy/lambda/deployLambdaLayers', () => {
  return { deployLambdaLayers: jest.fn() };
});

jest.mock('src/deploy/lambda/uploadCodeToS3', () => {
  return { uploadCodeToS3: jest.fn() };
});

const deploy = () => {
  return deployLambdaCode({
    lambdaEntryPoints: ['lambda.ts'],
    lambdaEntryPointsBaseDir: 'tests/fixtures/lambdaCodeExample',
    stackName: 'Stack',
  });
};

beforeEach(() => {
  jest.mocked(buildLambdaCode).mockResolvedValue(undefined);
  jest.mocked(uploadCodeToS3).mockResolvedValue({
    bucket: 'bucket',
    key: 'key',
    versionId: 'version',
  });
});

test('uploads the built code', async () => {
  await expect(deploy()).resolves.toEqual({
    bucket: 'bucket',
    key: 'key',
    versionId: 'version',
  });
});

test('uploads nothing when the built code fails to load', async () => {
  jest.mocked(buildLambdaCode).mockRejectedValue(new Error('fails to load'));

  await expect(deploy()).rejects.toThrow('fails to load');

  expect(uploadCodeToS3).not.toHaveBeenCalled();
  expect(deployLambdaLayers).not.toHaveBeenCalled();
});
