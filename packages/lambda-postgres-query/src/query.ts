import {
  InvokeCommand,
  type InvokeCommandInput,
  LambdaClient,
} from '@aws-sdk/client-lambda';
import camelcaseKeys from 'camelcase-keys';
import type { QueryConfig, QueryResult, QueryResultRow } from 'pg';

const lambdaClient = new LambdaClient();

const textDecoder = new TextDecoder('utf-8');

export type QueryParams = {
  functionName?: string;
  camelCaseKeys?: boolean;
} & QueryConfig;

/**
 * The payload the Lambda runtime returns when the query function fails:
 * `errorType` is the thrown error's name (`DatabaseError` for Postgres,
 * `Sandbox.Timedout` or a runtime error for a failed invocation).
 */
export type LambdaError = {
  errorType: string;
  errorMessage: string;
  trace?: string[];
  code?: string;
  errno?: string | number;
};

/**
 * Thrown by `query` when the query Lambda returns an error. `name` and
 * `errorType` carry the Lambda's `errorType`, so callers tell a Postgres
 * error from a failed invocation without matching the message.
 */
export class LambdaPostgresQueryError extends Error {
  errorType: string;

  code?: string;

  errno?: string | number;

  trace?: string[];

  constructor({ errorType, errorMessage, trace, code, errno }: LambdaError) {
    const details = [
      code !== undefined && `code: ${code}`,
      errno !== undefined && `errno: ${errno}`,
    ].filter(Boolean);

    // A failed multi-address connect throws an AggregateError with an empty
    // message; the thrown error must never reach error tracking blank.
    const fallbackMessage =
      [errorType, details.length ? `(${details.join(', ')})` : '']
        .filter(Boolean)
        .join(' ') || 'Lambda postgres query failed';

    super(errorMessage || fallbackMessage);

    this.name = errorType || 'LambdaPostgresQueryError';
    this.errorType = errorType;
    this.code = code;
    this.errno = errno;
    this.trace = trace;
  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const query = async <Rows extends QueryResultRow = any>(
  params: QueryParams | string
) => {
  try {
    const {
      functionName,
      camelCaseKeys = true,
      ...pgParams
    } = typeof params === 'string'
      ? {
          text: params,
        }
      : params;

    const input: InvokeCommandInput = {
      FunctionName: functionName || process.env.LAMBDA_POSTGRES_QUERY_FUNCTION,
      Payload: JSON.stringify({ ...pgParams }),
    };

    const { Payload } = await lambdaClient.send(new InvokeCommand(input));

    if (!Payload) {
      // eslint-disable-next-line no-console
      console.error('No payload returned from lambda query', { input });
      throw new Error('No payload returned from lambda query');
    }

    const data = textDecoder.decode(Payload);

    const result = JSON.parse(data) as QueryResult<Rows> | LambdaError;

    if ('errorType' in result) {
      throw new LambdaPostgresQueryError(result);
    }

    return {
      ...result,
      rows: result.rows.map((row) => {
        if (!camelCaseKeys) {
          return row;
        }

        return {
          ...row,
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          ...(camelcaseKeys(row, { deep: true }) as any),
        };
      }),
    };
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error invoking lambda-postgres-query: ', error);
    throw error;
  }
};
