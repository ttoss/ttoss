/* eslint-disable @typescript-eslint/no-explicit-any */
import { toGlobalId } from '@ttoss/ids';
import { allow, deny, shield } from 'graphql-shield';

import { createAppSyncResolverHandler } from '../../src';
import { AUTHORS, schemaComposer } from '../schemaComposer';

test.each([
  {
    sort: undefined,
    expected: ['Amanda', 'Bob', 'Charlie', 'David', 'Eve'],
  },
  {
    sort: 'SK_ASC',
    expected: ['Amanda', 'Bob', 'Charlie', 'David', 'Eve'],
  },
  {
    sort: 'SK_DESC',
    expected: ['Eve', 'David', 'Charlie', 'Bob', 'Amanda'],
  },
])('should return enum values as args', async ({ sort, expected }) => {
  const handler = createAppSyncResolverHandler({ schemaComposer });

  const event = {
    info: {
      parentTypeName: 'Query',
      fieldName: 'authors',
    },
    arguments: { sort },
    source: {},
  } as any;

  const context = {} as any;

  const callback = jest.fn();

  const response = await handler(event, context, callback);

  const skOrder = response.edges.map((edge: any) => {
    return edge.node.sk;
  });

  expect(skOrder).toEqual(expected);
});

/**
 * A middleware makes `buildSchema` return a schema whose types are new
 * instances the `schemaComposer` never registered. The enum default and the
 * enum value mapping must survive that.
 */
test.each([
  {
    sort: undefined,
    expected: ['Amanda', 'Bob', 'Charlie', 'David', 'Eve'],
  },
  {
    sort: 'SK_ASC',
    expected: ['Amanda', 'Bob', 'Charlie', 'David', 'Eve'],
  },
  {
    sort: 'SK_DESC',
    expected: ['Eve', 'David', 'Charlie', 'Bob', 'Amanda'],
  },
  {
    sort: 'NOT_AN_ENUM_VALUE',
    expected: ['Amanda', 'Bob', 'Charlie', 'David', 'Eve'],
  },
])(
  'should return enum values as args when middlewares are applied, sort: $sort',
  async ({ sort, expected }) => {
    const passThrough = async (
      resolve: any,
      root: any,
      args: any,
      context: any,
      info: any
    ) => {
      return resolve(root, args, context, info);
    };

    const handler = createAppSyncResolverHandler({
      schemaComposer,
      middlewares: [passThrough],
    });

    const event = {
      info: {
        parentTypeName: 'Query',
        fieldName: 'authors',
      },
      arguments: { sort },
      source: {},
    } as any;

    const response = await handler(event, {} as any, jest.fn());

    const skOrder = response.edges.map((edge: any) => {
      return edge.node.sk;
    });

    expect(skOrder).toEqual(expected);
  }
);

test('lambda handler should call author resolver correctly', async () => {
  const handler = createAppSyncResolverHandler({ schemaComposer });

  const author = AUTHORS[0];

  const event = {
    info: {
      parentTypeName: 'Query',
      fieldName: 'author',
    },
    arguments: {
      id: toGlobalId('Author', [author.pk, author.sk].join('##')),
    },
    source: {},
  } as any;

  const context = {} as any;

  const callback = jest.fn();

  const response = await handler(event, context, callback);

  expect(response).toEqual(author);
});

describe('testing middlewares', () => {
  const permissionError = new Error('Test Not allowed');
  permissionError.name = 'NotAllowed';

  test.each([
    shield(
      {
        Query: {
          '*': deny,
        },
      },
      {
        fallbackRule: deny,
        fallbackError: permissionError,
      }
    ),
    shield(
      {
        Query: {
          '*': deny,
        },
      },
      {
        fallbackRule: allow,
        fallbackError: permissionError,
      }
    ),
    shield(
      {
        Query: {
          author: deny,
        },
      },
      {
        fallbackRule: allow,
        fallbackError: permissionError,
      }
    ),
  ])('should NOT query author %#', async (permissions) => {
    const handler = createAppSyncResolverHandler({
      schemaComposer,
      middlewares: [permissions],
    });

    const author = AUTHORS[0];

    const event = {
      info: {
        parentTypeName: 'Query',
        fieldName: 'author',
      },
      arguments: {
        id: toGlobalId('Author', [author.pk, author.sk].join('##')),
      },
      source: {},
    } as any;

    const context = {} as any;

    const callback = jest.fn();

    let error;

    try {
      await handler(event, context, callback);
    } catch (error_) {
      error = error_;
    } finally {
      expect(error).toEqual(permissionError);
    }
  });

  test.each([
    shield(
      {
        Query: {
          author: allow,
        },
      },
      {
        fallbackRule: allow,
      }
    ),
    shield({
      Query: {
        author: allow,
      },
    }),
    shield(
      {
        Query: {
          '*': deny,
          author: allow,
        },
        Author: {
          id: allow,
          name: allow,
        },
      },
      {
        fallbackRule: deny,
      }
    ),
    shield(
      {
        Query: {
          '*': deny,
          author: allow,
        },
        Author: {
          '*': allow,
        },
      },
      {
        fallbackRule: deny,
      }
    ),
  ])('should query author %#', async (permissions) => {
    const handler = createAppSyncResolverHandler({
      schemaComposer,
      middlewares: [permissions],
    });

    const author = AUTHORS[0];

    const event = {
      info: {
        parentTypeName: 'Query',
        fieldName: 'author',
      },
      arguments: {
        id: toGlobalId('Author', [author.pk, author.sk].join('##')),
      },
      source: {},
    } as any;

    const context = {} as any;

    const callback = jest.fn();

    const response = await handler(event, context, callback);

    expect(response).toEqual(author);
  });
});

describe('testing headers', () => {
  const newSchemaComposer = schemaComposer.clone();

  const queryAuthorResolver = jest.fn();

  const resolver = newSchemaComposer.createResolver({
    name: 'mockedAuthor',
    type: `type MockedAuthor { id: ID! name: String! }`,
    resolve: queryAuthorResolver,
  });

  newSchemaComposer.Query.addFields({ mockedAuthor: resolver });

  const encode = (credentials: any) => {
    return Buffer.from(JSON.stringify(credentials)).toString('base64');
  };

  const decode = (credentials: string) => {
    return JSON.parse(Buffer.from(credentials, 'base64').toString('utf-8'));
  };

  const handler = createAppSyncResolverHandler({
    schemaComposer: newSchemaComposer,
    middlewares: [
      (resolver, source, args, context, info) => {
        const { headers } = context.request;
        const credentials = decode(headers['x-credentials']);
        const newContext = { ...context, headers, credentials };
        return resolver(source, args, newContext, info);
      },
    ],
  });

  const mockCredentials = {
    accessKeyId: 'accessKeyId',
    secretAccessKey: 'secretAccessKey',
    sessionToken: 'sessionToken',
  };

  const headers = {
    header1: 'header1',
    header2: 'header2',
    header3: 'header3',
  };

  const event = {
    info: {
      parentTypeName: 'Query',
      fieldName: 'mockedAuthor',
    },
    request: {
      headers: {
        ...headers,
        'x-credentials': encode(mockCredentials as any),
      },
    },
    source: {},
  } as any;

  const context = {} as any;

  const callback = jest.fn();

  test('should add credentials to context', async () => {
    await handler(event, context, callback);

    expect(queryAuthorResolver).toHaveBeenCalledWith(
      expect.objectContaining({
        context: expect.objectContaining({
          credentials: mockCredentials,
        }),
      })
    );
  });

  test('should add headers to context', async () => {
    await handler(event, context, callback);

    expect(queryAuthorResolver).toHaveBeenCalledWith(
      expect.objectContaining({
        context: expect.objectContaining({
          headers: expect.objectContaining(headers),
        }),
      })
    );
  });
});

describe('testing context enrichment via createContext', () => {
  const enrichedSchemaComposer = schemaComposer.clone();

  const enrichedResolver = jest.fn();

  const resolver = enrichedSchemaComposer.createResolver({
    name: 'enrichedAuthor',
    type: `type EnrichedAuthor { id: ID! name: String! }`,
    resolve: enrichedResolver,
  });

  enrichedSchemaComposer.Query.addFields({ enrichedAuthor: resolver });

  const MOCK_USER_ID = 'user-123';

  const handler = createAppSyncResolverHandler({
    schemaComposer: enrichedSchemaComposer,
    createContext: async ({ identity }) => {
      const hasSub =
        identity && typeof (identity as { sub?: string }).sub === 'string';
      return {
        userId: hasSub ? await Promise.resolve(MOCK_USER_ID) : undefined,
      };
    },
  });

  const event = {
    info: {
      parentTypeName: 'Query',
      fieldName: 'enrichedAuthor',
    },
    arguments: {},
    source: {},
    identity: { sub: 'cognito-sub-abc' },
  } as any;

  const context = {} as any;

  const callback = jest.fn();

  test('should add userId to context before the resolver runs', async () => {
    await handler(event, context, callback);

    expect(enrichedResolver).toHaveBeenCalledWith(
      expect.objectContaining({
        context: expect.objectContaining({
          userId: MOCK_USER_ID,
        }),
      })
    );
  });

  test('should still have original identity in context', async () => {
    await handler(event, context, callback);

    expect(enrichedResolver).toHaveBeenCalledWith(
      expect.objectContaining({
        context: expect.objectContaining({
          identity: event.identity,
        }),
      })
    );
  });
});

describe('connection count from the AppSync selection set', () => {
  const resolveAuthors = async (info: Record<string, unknown>) => {
    const handler = createAppSyncResolverHandler({ schemaComposer });

    const event = {
      info: { parentTypeName: 'Query', fieldName: 'authors', ...info },
      arguments: { first: 2 },
      source: {},
    } as any;

    return handler(event, {} as any, jest.fn());
  };

  const edgesList = ['edges', 'edges/node', 'edges/node/id'];

  test.each([
    {
      case: 'selection set without the resolved field',
      selectionSetGraphQL:
        '{\n  count\n  edges {\n    node {\n      id\n    }\n  }\n}',
      selectionSetList: ['count', ...edgesList],
    },
    {
      case: 'selection set wrapped in the resolved field',
      selectionSetGraphQL:
        '{\n  authors(first: $first) {\n    count\n    edges {\n      node {\n        id\n      }\n    }\n  }\n}',
      selectionSetList: ['count', ...edgesList],
    },
    {
      case: 'aliased count',
      selectionSetGraphQL:
        '{\n  total: count\n  edges {\n    node {\n      id\n    }\n  }\n}',
      selectionSetList: ['total', ...edgesList],
    },
    {
      case: 'count selected through a named fragment spread',
      selectionSetGraphQL: '{\n  ...AuthorsList_authors\n}',
      selectionSetList: ['count', ...edgesList],
    },
    {
      case: 'count selected through a nested named fragment spread',
      selectionSetGraphQL:
        '{\n  edges {\n    node {\n      id\n    }\n  }\n  ... on AuthorConnection {\n    ...AuthorsCount\n  }\n}',
      selectionSetList: ['count', ...edgesList],
    },
    {
      case: 'named fragment spread beside an inline fragment',
      selectionSetGraphQL:
        '{\n  ...AuthorsCount\n  ... on AuthorConnection {\n    edges {\n      node {\n        id\n      }\n    }\n  }\n}',
      selectionSetList: ['count', ...edgesList],
    },
  ])(
    'should return the total count, $case',
    async ({ selectionSetGraphQL, selectionSetList }) => {
      const response = await resolveAuthors({
        selectionSetGraphQL,
        selectionSetList,
      });

      expect(response.count).toEqual(AUTHORS.length);
      expect(response.edges).toHaveLength(2);
    }
  );

  test('should not run the count query when count is not selected', async () => {
    const response = await resolveAuthors({
      selectionSetGraphQL: '{\n  edges {\n    node {\n      id\n    }\n  }\n}',
      selectionSetList: edgesList,
    });

    expect(response.count).toEqual(0);
    expect(response.edges).toHaveLength(2);
  });

  test('should still resolve when the selection set cannot be parsed', async () => {
    const response = await resolveAuthors({
      selectionSetGraphQL: '{\n  count\n  edges {',
      selectionSetList: ['count', ...edgesList],
    });

    expect(response.edges).toHaveLength(2);
  });

  test('should keep the AppSync info fields for middlewares', async () => {
    const infos: any[] = [];

    const handler = createAppSyncResolverHandler({
      schemaComposer,
      middlewares: [
        async (resolve: any, root: any, args: any, context: any, info: any) => {
          infos.push(info);
          return resolve(root, args, context, info);
        },
      ],
    });

    const selectionSetList = ['count', ...edgesList];

    await handler(
      {
        info: {
          parentTypeName: 'Query',
          fieldName: 'authors',
          variables: { first: 2 },
          selectionSetGraphQL: '{\n  count\n}',
          selectionSetList,
        },
        arguments: { first: 2 },
        source: {},
      } as any,
      {} as any,
      jest.fn()
    );

    expect(infos[0]).toMatchObject({
      parentTypeName: 'Query',
      fieldName: 'authors',
      variables: { first: 2 },
      selectionSetList,
      variableValues: { first: 2 },
    });
    expect(infos[0].parentType.name).toEqual('Query');
    expect(infos[0].returnType.toString()).toEqual('AuthorConnection');
  });
});

/**
 * AppSync invokes the Lambda once per field, and each middleware rebuilds the
 * whole schema: building it per invocation costs every field of every request.
 */
test('should build the schema once for every invocation of a handler', async () => {
  const buildSchemaSpy = jest.spyOn(schemaComposer, 'buildSchema');

  const createContext = jest.fn(async () => {
    return {};
  });

  const middleware = jest.fn((resolve, source, args, context, info) => {
    return resolve(source, args, context, info);
  });

  const handler = createAppSyncResolverHandler({
    schemaComposer,
    middlewares: [middleware],
    createContext,
  });

  const event = {
    info: { parentTypeName: 'Query', fieldName: 'authors' },
    arguments: {},
    source: {},
  } as any;

  await handler(event, {} as any, jest.fn());
  await handler(event, {} as any, jest.fn());
  await handler(event, {} as any, jest.fn());

  expect(buildSchemaSpy).toHaveBeenCalledTimes(1);

  // What belongs to one request still runs on each.
  expect(createContext).toHaveBeenCalledTimes(3);
  expect(middleware).toHaveBeenCalledTimes(3);

  buildSchemaSpy.mockRestore();
});
