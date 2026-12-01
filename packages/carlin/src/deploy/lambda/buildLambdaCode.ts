import fs from 'node:fs';
import { builtinModules } from 'node:module';
import path from 'node:path';

import { typescriptConfig } from '@ttoss/config';
import * as esbuild from 'esbuild';

import { log } from '../../utils/log';
import { checkLambdaCodeLoads } from './checkLambdaCodeLoads';

const logPrefix = 'lambda';

/**
 * Carlin builds the Lambda code using esbuild. It can build the code as ESM or
 * CJS format. When building as ESM, it will split the code into multiple files,
 * which reduces the payload size when deploying the Lambda function. The file
 * extension of the output files will be `.mjs` for ESM and `.cjs` for CJS.
 *
 * The build ends by loading every entry point it emitted and throws if one
 * fails, so code that crashes at initialization is never uploaded.
 */
export const buildLambdaCode = async ({
  lambdaEntryPoints,
  lambdaEntryPointsBaseDir = '.',
  lambdaExternal = [],
  lambdaFormat = 'esm',
  lambdaOutdir,
  lambdaSourceMaps = false,
}: {
  lambdaEntryPoints: string[];
  lambdaEntryPointsBaseDir: string;
  lambdaExternal?: string[];
  lambdaFormat?: 'esm' | 'cjs';
  lambdaOutdir: string;
  lambdaSourceMaps?: boolean;
}) => {
  log.info(logPrefix, 'Building Lambda single file...');

  /**
   * Remove the output directory if it exists to not mix old files with the
   * new ones.
   */
  if (fs.existsSync(lambdaOutdir)) {
    fs.rmSync(lambdaOutdir, { recursive: true });
  }

  const entryPoints = lambdaEntryPoints.map((entryPoint) => {
    return path.resolve(process.cwd(), lambdaEntryPointsBaseDir, entryPoint);
  });

  const { errors, metafile } = esbuild.buildSync({
    banner: {
      js: '// Powered by carlin (https://ttoss.dev/docs/carlin/)',
    },
    bundle: true,
    entryPoints,
    external: [
      /**
       * Only AWS SDK v3 on Node.js 18.x or higher.
       * https://aws.amazon.com/blogs/compute/node-js-18-x-runtime-now-available-in-aws-lambda/
       */
      '@aws-sdk/*',
      ...builtinModules,
      ...lambdaExternal,
    ],
    /**
     * Some packages as `graphql` are not compatible with ESM yet.
     * https://github.com/graphql/graphql-js/issues/3603
     */
    format: lambdaFormat,
    /**
     * https://esbuild.github.io/api/#minify
     */
    metafile: true,
    minifySyntax: true,
    platform: 'node',
    /**
     * Node applies the map only with `--enable-source-maps`, which
     * `addSourceMapsNodeOptions` sets on every function. Without
     * `sourcesContent`: Node maps a frame from names and lines alone, and the
     * source text would only grow the zip.
     */
    ...(lambdaSourceMaps
      ? { sourcemap: 'linked' as const, sourcesContent: false }
      : {}),
    splitting: lambdaFormat === 'esm',
    outbase: path.join(process.cwd(), lambdaEntryPointsBaseDir),
    outdir: path.join(process.cwd(), lambdaOutdir),
    outExtension: { '.js': lambdaFormat === 'esm' ? '.mjs' : '.cjs' },
    target: typescriptConfig.target,
    treeShaking: true,
  });

  if (errors.length > 0) {
    throw errors;
  }

  // Shared chunks (ESM splitting) carry no `entryPoint`: only the files the
  // functions' handlers point at are listed.
  const lambdaEntryOutputs = Object.entries(metafile.outputs)
    .filter(([, output]) => {
      return output.entryPoint !== undefined;
    })
    .map(([outputPath]) => {
      return path.resolve(process.cwd(), outputPath);
    });

  checkLambdaCodeLoads({ lambdaEntryOutputs });
};
