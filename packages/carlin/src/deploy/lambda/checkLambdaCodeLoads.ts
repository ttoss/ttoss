import { spawnSync } from 'node:child_process';
import path from 'node:path';

import { log } from '../../utils/log';

const logPrefix = 'lambda';

const LOAD_TIMEOUT_MS = 60_000;

// Loads the file the way the Lambda Node.js runtime does: `require` for
// CommonJS, `import()` for ES modules. Exits on its own so an open handle left
// by the module's top-level code (a timer, a socket) does not hang the check.
//
// `@aws-sdk/*` is external because the Lambda runtime provides it, so it is
// often not installed where carlin runs. A missing one is replaced by a stub
// that accepts any use (construct, call, property), so the check reaches the
// bundle's own initialization instead of stopping at the first SDK import.
// ES modules need the stub's named exports up front: they are read from the
// importing file's `import { ... } from '@aws-sdk/...'` statements.
const LOADER = `
const Module = require('node:module');
const fs = require('node:fs');
const { fileURLToPath } = require('node:url');

const file = process.argv[1];
const PROVIDED_BY_RUNTIME = /^@aws-sdk\\//;
const STUB_PROTOCOL = 'carlin-stub:';

const isNotFound = (error) => {
  return Boolean(error) && (error.code === 'MODULE_NOT_FOUND' || error.code === 'ERR_MODULE_NOT_FOUND');
};

const stub = new Proxy(function () {}, {
  get: (target, key) => {
    if (key === 'then') return undefined;
    if (key === Symbol.toPrimitive) return () => '';
    return stub;
  },
  apply: () => stub,
  construct: () => stub,
});
globalThis.__carlinLoadCheckStub = stub;

const originalLoad = Module._load;
Module._load = function (request, ...rest) {
  try {
    return originalLoad.call(this, request, ...rest);
  } catch (error) {
    if (PROVIDED_BY_RUNTIME.test(request) && isNotFound(error)) return stub;
    throw error;
  }
};

const namedImports = (specifier, parentURL) => {
  if (!parentURL || !parentURL.startsWith('file:')) return [];
  const source = fs.readFileSync(fileURLToPath(parentURL), 'utf8');
  const escaped = specifier.replace(/[.*+?^\${}()|[\\]\\\\/]/g, '\\\\$&');
  const pattern = new RegExp('(?:import|export)\\\\s*(?:[\\\\w$]+\\\\s*,\\\\s*)?\\\\{([^}]*)\\\\}\\\\s*from\\\\s*["\\']' + escaped + '["\\']', 'g');
  const names = new Set();
  for (const match of source.matchAll(pattern)) {
    for (const part of match[1].split(',')) {
      const name = part.trim().split(/\\s+as\\s+/)[0].trim();
      if (/^[A-Za-z_$][\\w$]*$/.test(name) && name !== 'default') names.add(name);
    }
  }
  return [...names];
};

if (typeof Module.registerHooks === 'function') {
  Module.registerHooks({
    resolve(specifier, context, nextResolve) {
      try {
        return nextResolve(specifier, context);
      } catch (error) {
        const fromImport = (context.conditions || []).includes('import');
        if (!fromImport || !PROVIDED_BY_RUNTIME.test(specifier) || !isNotFound(error)) throw error;
        const names = namedImports(specifier, context.parentURL);
        return { url: STUB_PROTOCOL + specifier + '?' + names.join(','), shortCircuit: true };
      }
    },
    load(url, context, nextLoad) {
      if (!url.startsWith(STUB_PROTOCOL)) return nextLoad(url, context);
      const names = url.split('?')[1].split(',').filter(Boolean);
      const source = 'const stub = globalThis.__carlinLoadCheckStub; export default stub;' +
        names.map((name) => 'export const ' + name + ' = stub;').join('');
      return { format: 'module', source, shortCircuit: true };
    },
  });
}

const load = file.endsWith('.mjs')
  ? import(require('node:url').pathToFileURL(file).href)
  : Promise.resolve().then(() => require(file));
load.then(
  () => process.exit(0),
  (error) => {
    console.error((error && error.stack) || String(error));
    process.exit(1);
  }
);
`;

/**
 * Loads every built Lambda entry point in a separate Node.js process and
 * throws if one fails, so a bundle that crashes at module initialization never
 * reaches the function. Only the module's top-level code runs; the handler is
 * not invoked. A runtime-provided `@aws-sdk/*` module missing where carlin
 * runs is replaced by a stub.
 */
export const checkLambdaCodeLoads = ({
  lambdaEntryOutputs,
}: {
  lambdaEntryOutputs: string[];
}) => {
  log.info(logPrefix, 'Checking that the Lambda code loads...');

  for (const file of lambdaEntryOutputs) {
    const result = spawnSync(
      process.execPath,
      ['--enable-source-maps', '-e', LOADER, file],
      { encoding: 'utf8', timeout: LOAD_TIMEOUT_MS }
    );

    const relativeFile = path.relative(process.cwd(), file);

    if (result.error) {
      throw new Error(
        `Lambda code ${relativeFile} did not finish loading: ${result.error.message}`
      );
    }

    if (result.status !== 0) {
      throw new Error(
        `Lambda code ${relativeFile} fails to load, so it was not deployed:\n${result.stderr}`
      );
    }
  }
};
