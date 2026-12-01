// Provided by the Lambda runtime and installed nowhere: the check stubs it.
import {
  CarlinLoadCheckClient,
  CarlinLoadCheckCommand as Command,
  // @ts-expect-error -- a module that does not exist on purpose.
} from '@aws-sdk/client-carlin-load-check-missing';

const client = new CarlinLoadCheckClient({ region: 'us-east-1' });

export const handler = async () => {
  return client.send(new Command({}));
};
