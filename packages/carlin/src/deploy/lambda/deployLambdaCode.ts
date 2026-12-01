import fs from 'node:fs';
import path from 'node:path';

import { log } from '../../utils/log';
import { buildLambdaCode } from './buildLambdaCode';
import { checkLambdaCodeLoads } from './checkLambdaCodeLoads';
import { deployLambdaLayers } from './deployLambdaLayers';
import { uploadCodeToECR } from './uploadCodeToECR';
import { uploadCodeToS3 } from './uploadCodeToS3';

const logPrefix = 'lambda';

export const deployLambdaCode = async ({
  lambdaDockerfile,
  lambdaExternal = [],
  lambdaImage,
  lambdaEntryPoints,
  lambdaEntryPointsBaseDir = 'src',
  lambdaFormat,
  lambdaLoadCheck = false,
  lambdaOutdir = 'out',
  lambdaSourceMaps,
  stackName,
}: {
  lambdaDockerfile?: string;
  lambdaExternal?: string[];
  lambdaImage?: boolean;
  lambdaEntryPoints: string[];
  lambdaEntryPointsBaseDir?: string;
  lambdaFormat?: 'esm' | 'cjs';
  lambdaLoadCheck?: boolean;
  lambdaOutdir?: string;
  lambdaSourceMaps?: boolean;
  stackName: string;
}) => {
  if (!lambdaEntryPoints.length) {
    return {};
  }

  log.info(logPrefix, 'Deploying Lambda code...');

  for (const entryPoint of lambdaEntryPoints) {
    const entryPointPath = path.resolve(lambdaEntryPointsBaseDir, entryPoint);
    if (!fs.existsSync(entryPointPath)) {
      throw new Error(`Entry point ${entryPointPath} does not exist.`);
    }
  }

  const { lambdaEntryOutputs } = await buildLambdaCode({
    lambdaExternal,
    lambdaEntryPoints,
    lambdaEntryPointsBaseDir,
    lambdaFormat,
    lambdaOutdir,
    lambdaSourceMaps,
  });

  if (lambdaLoadCheck) {
    checkLambdaCodeLoads({ lambdaEntryOutputs });
  }

  const { bucket, key, versionId } = await uploadCodeToS3({
    stackName,
    lambdaOutdir,
  });

  if (!lambdaImage) {
    await deployLambdaLayers({ lambdaExternal });
    return { bucket, key, versionId };
  }

  const { imageUri } = await uploadCodeToECR({
    bucket,
    key,
    versionId,
    lambdaDockerfile,
    lambdaExternal,
  });

  return { imageUri };
};
