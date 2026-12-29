import { InvokeCommand, LambdaClient } from '@aws-sdk/client-lambda';
import { mockClient } from 'aws-sdk-client-mock';
import { LambdaPostgresQueryError, query } from 'src/query';

const lambdaMock = mockClient(LambdaClient);

beforeEach(() => {
  lambdaMock.reset();
});

/**
 * Mock console.error to prevent logs during tests.
 */
beforeAll(() => {
  jest.spyOn(console, 'error').mockImplementation(() => {});
});

test('should accept string or object as parameters', async () => {
  const text = 'SELECT * FROM table';

  lambdaMock
    .on(InvokeCommand, {
      Payload: JSON.stringify({ text }),
    })
    .resolves({
      Payload: new TextEncoder().encode(
        JSON.stringify({
          rows: [{ id: 1 }],
        })
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ) as any,
    });

  const result1 = await query(text);
  const result2 = await query({ text });

  expect(result1.rows).toEqual([{ id: 1 }]);
  expect(result2.rows).toEqual([{ id: 1 }]);
});

test('should add camelCaseKeys to the rows', async () => {
  lambdaMock.on(InvokeCommand).resolves({
    Payload: new TextEncoder().encode(
      JSON.stringify({
        rows: [{ snake_case: 'value', obj_nested: { snake_case: 'value' } }],
      })
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ) as any,
  });

  const result = await query('SELECT * FROM table');

  expect(result.rows).toEqual([
    {
      snakeCase: 'value',
      snake_case: 'value',
      objNested: { snakeCase: 'value' },
      obj_nested: { snake_case: 'value' },
    },
  ]);
});

test('should decode special characters', async () => {
  const textWithSpecialCharacters = 'special characters: áéíóúñ';

  lambdaMock.on(InvokeCommand).resolves({
    Payload: new TextEncoder().encode(
      JSON.stringify({
        rows: [
          {
            text: textWithSpecialCharacters,
          },
        ],
      })
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ) as any,
  });

  const result = await query('SELECT * FROM table');

  expect(result.rows).toEqual([
    {
      text: textWithSpecialCharacters,
    },
  ]);
});

test('should not add camelCaseKeys to the rows', async () => {
  lambdaMock.on(InvokeCommand).resolves({
    Payload: new TextEncoder().encode(
      JSON.stringify({
        rows: [{ snake_case: 'value', obj_nested: { snake_case: 'value' } }],
      })
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ) as any,
  });

  const result = await query({
    text: 'SELECT * FROM table',
    camelCaseKeys: false,
  });

  expect(result.rows).toEqual([
    {
      snake_case: 'value',
      obj_nested: { snake_case: 'value' },
    },
  ]);
});

test('should throw error.message', async () => {
  const text = 'SELECT * FROM table';

  const errorMessage = 'error message';

  lambdaMock
    .on(InvokeCommand, {
      Payload: JSON.stringify({ text }),
    })
    .resolves({
      Payload: new TextEncoder().encode(
        JSON.stringify({
          errorType: 'Error',
          errorMessage,
          trace: ['trace'],
        })
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ) as any,
    });

  await expect(query(text)).rejects.toThrow(errorMessage);
});

test('should use functionName when provided', async () => {
  const functionName = 'LambdaPostgresReadQueryFunction';

  lambdaMock.on(InvokeCommand).resolves({
    Payload: new TextEncoder().encode(
      JSON.stringify({
        rows: [{ id: 1 }],
      })
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ) as any,
  });

  await query({
    text: 'SELECT * FROM table',
    functionName,
  });

  expect(
    (lambdaMock.calls()[0].args[0].input as { FunctionName: string })
      .FunctionName
  ).toBe(functionName);
});

test('should use LAMBDA_POSTGRES_QUERY_FUNCTION when functionName is not provided', async () => {
  const envFunctionName = 'LambdaPostgresDefaultQueryFunction';
  const previousValue = process.env.LAMBDA_POSTGRES_QUERY_FUNCTION;

  process.env.LAMBDA_POSTGRES_QUERY_FUNCTION = envFunctionName;

  lambdaMock.on(InvokeCommand).resolves({
    Payload: new TextEncoder().encode(
      JSON.stringify({
        rows: [{ id: 1 }],
      })
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ) as any,
  });

  try {
    await query({
      text: 'SELECT * FROM table',
    });

    expect(
      (lambdaMock.calls()[0].args[0].input as { FunctionName: string })
        .FunctionName
    ).toBe(envFunctionName);
  } finally {
    if (previousValue === undefined) {
      delete process.env.LAMBDA_POSTGRES_QUERY_FUNCTION;
    } else {
      process.env.LAMBDA_POSTGRES_QUERY_FUNCTION = previousValue;
    }
  }
});

const resolveLambdaError = (payload: Record<string, unknown>) => {
  lambdaMock.on(InvokeCommand).resolves({
    FunctionError: 'Unhandled',
    Payload: new TextEncoder().encode(
      JSON.stringify(payload)
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ) as any,
  });
};

test('should keep the Lambda errorType and pg code on the thrown error', async () => {
  resolveLambdaError({
    errorType: 'DatabaseError',
    errorMessage: 'relation "table" does not exist',
    code: '42P01',
    trace: ['trace'],
  });

  const error = await query('SELECT * FROM table').catch((error_) => {
    return error_;
  });

  expect(error).toBeInstanceOf(LambdaPostgresQueryError);
  expect(error).toMatchObject({
    name: 'DatabaseError',
    errorType: 'DatabaseError',
    message: 'relation "table" does not exist',
    code: '42P01',
    trace: ['trace'],
  });
});

test('should tell a failed invocation from a Postgres error by errorType', async () => {
  resolveLambdaError({
    errorType: 'Sandbox.Timedout',
    errorMessage: 'Task timed out after 30.00 seconds',
  });

  await expect(query('SELECT * FROM table')).rejects.toMatchObject({
    name: 'Sandbox.Timedout',
    errorType: 'Sandbox.Timedout',
    message: 'Task timed out after 30.00 seconds',
  });
});

test('should never throw a blank error when errorMessage is empty', async () => {
  resolveLambdaError({ errorType: 'AggregateError', errorMessage: '' });

  await expect(query('SELECT * FROM table')).rejects.toMatchObject({
    name: 'AggregateError',
    errorType: 'AggregateError',
    message: 'AggregateError',
  });
});

test('should add code and errno to the fallback message', async () => {
  resolveLambdaError({
    errorType: 'Error',
    errorMessage: '',
    code: 'ECONNREFUSED',
    errno: -111,
  });

  await expect(query('SELECT * FROM table')).rejects.toMatchObject({
    message: 'Error (code: ECONNREFUSED, errno: -111)',
    code: 'ECONNREFUSED',
    errno: -111,
  });
});

test('should name the error when the payload has neither errorType nor errorMessage', async () => {
  resolveLambdaError({ errorType: '', errorMessage: '' });

  await expect(query('SELECT * FROM table')).rejects.toMatchObject({
    name: 'LambdaPostgresQueryError',
    message: 'Lambda postgres query failed',
  });
});
