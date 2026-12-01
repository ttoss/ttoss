import { buildLambdaCode } from 'src/deploy/lambda/buildLambdaCode';
import { checkLambdaCodeLoads } from 'src/deploy/lambda/checkLambdaCodeLoads';
import { deployLambdaCode } from 'src/deploy/lambda/deployLambdaCode';
import { deployLambdaLayers } from 'src/deploy/lambda/deployLambdaLayers';
import { uploadCodeToS3 } from 'src/deploy/lambda/uploadCodeToS3';

jest.mock('src/deploy/lambda/buildLambdaCode', () => {
  return { buildLambdaCode: jest.fn() };
});

jest.mock('src/deploy/lambda/checkLambdaCodeLoads', () => {
  return { checkLambdaCodeLoads: jest.fn() };
});

jest.mock('src/deploy/lambda/deployLambdaLayers', () => {
  return { deployLambdaLayers: jest.fn() };
});

jest.mock('src/deploy/lambda/uploadCodeToS3', () => {
  return { uploadCodeToS3: jest.fn() };
});

const lambdaEntryOutputs = ['/repo/out/lambda.mjs'];

const deploy = (lambdaLoadCheck?: boolean) => {
  return deployLambdaCode({
    lambdaEntryPoints: ['lambda.ts'],
    lambdaEntryPointsBaseDir: 'tests/fixtures/lambdaCodeExample',
    lambdaLoadCheck,
    stackName: 'Stack',
  });
};

beforeEach(() => {
  jest.mocked(buildLambdaCode).mockResolvedValue({ lambdaEntryOutputs });
  jest.mocked(uploadCodeToS3).mockResolvedValue({
    bucket: 'bucket',
    key: 'key',
    versionId: 'version',
  });
});

test('does not check that the code loads by default', async () => {
  await expect(deploy()).resolves.toEqual({
    bucket: 'bucket',
    key: 'key',
    versionId: 'version',
  });

  expect(checkLambdaCodeLoads).not.toHaveBeenCalled();
});

test('checks the built entry points load before uploading them', async () => {
  await deploy(true);

  expect(checkLambdaCodeLoads).toHaveBeenCalledWith({ lambdaEntryOutputs });
  expect(
    jest.mocked(checkLambdaCodeLoads).mock.invocationCallOrder[0]
  ).toBeLessThan(jest.mocked(uploadCodeToS3).mock.invocationCallOrder[0]);
});

test('uploads nothing when the code fails to load', async () => {
  jest.mocked(checkLambdaCodeLoads).mockImplementation(() => {
    throw new Error('fails to load');
  });

  await expect(deploy(true)).rejects.toThrow('fails to load');

  expect(uploadCodeToS3).not.toHaveBeenCalled();
  expect(deployLambdaLayers).not.toHaveBeenCalled();
});
