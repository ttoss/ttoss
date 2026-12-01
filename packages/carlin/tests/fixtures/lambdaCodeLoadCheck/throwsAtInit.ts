// Provided by the Lambda runtime and installed nowhere: the check stubs it.
// @ts-expect-error -- a module that does not exist on purpose.
import { CarlinLoadCheckClient } from '@aws-sdk/client-carlin-load-check-missing';

import { common } from '../lambdaCodeExample/commonModule/common';

const client = new CarlinLoadCheckClient({ region: 'us-east-1' });

// Top-level code that throws after the SDK import, as a bundle with a broken
// module initialization order does when the Lambda runtime loads it.
if (common !== undefined) {
  throw new Error('lambda code throws while loading');
}

export const handler = async () => {
  return client;
};
