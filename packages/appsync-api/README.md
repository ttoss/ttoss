# @ttoss/appsync-api

This package provides a opinionated way to create an AppSync API using [`@ttoss/graphql-api` API](/docs/modules/packages/graphql-api/).

## Installation

```bash
pnpm add @ttoss/appsync-api @ttoss/graphql-api graphql
```

## Getting Started

You can create and deploy an AppSync API in four steps:

1. Create a `schemaComposer` object using [`graphql-compose`](https://graphql-compose.github.io/docs/intro/quick-start.html), that the next steps will use to create the API.

2. Create a `cloudformation.ts` file that exports a CloudFormation template using `createApiTemplate`. Use `importValueFromParameter` from `@ttoss/cloudformation` to import cross-stack values whose export names come from template parameters:

```typescript
import { importValueFromParameter } from '@ttoss/cloudformation';
import { createApiTemplate } from '@ttoss/appsync-api';
import { schemaComposer } from './schemaComposer';

const template = createApiTemplate({
  schemaComposer,
  dataSource: {
    roleArn: importValueFromParameter('AppSyncLambdaDataSourceIAMRoleArn'),
  },
  lambdaFunction: {
    roleArn: importValueFromParameter('AppSyncLambdaFunctionIAMRoleArn'),
    environment: {
      variables: {
        TABLE_NAME: { Ref: 'DynamoTableName' },
        SHARED_SECRET: importValueFromParameter('SharedSecretExportedName'),
      },
    },
  },
});

export default template;
```

3. Create a `lambda.ts` file that exports a Lambda handler function using `createAppSyncResolverHandler`:

```typescript
import { createAppSyncResolverHandler } from '@ttoss/appsync-api';
import { schemaComposer } from './schemaComposer';

export const handler = createAppSyncResolverHandler({ schemaComposer });
```

Call it at module scope, after every type and resolver is registered on `schemaComposer`: the schema, middlewares included, is built once when the handler is created and reused by every invocation. AppSync invokes the Lambda once per field, so building it per invocation would add that cost to each field of a request.

4. Add `graphql` to the `lambdaExternals` array on `carlin.yml`:

```yml
lambdaExternals:
  - graphql
```

Now you can deploy your API using `carlin deploy`:

```bash
carlin deploy
```

## API

### Resolvers Context

The `createAppSyncResolverHandler` function adds the `context` object to the resolvers. This object contains the following properties:

- `handler` - [AWS Lambda context object](https://docs.aws.amazon.com/lambda/latest/dg/nodejs-context.html).
- `request` - AppSync request object (see [Request section](https://docs.aws.amazon.com/appsync/latest/devguide/resolver-context-reference-js.html)).
- `identity` - AppSync identity object (see [Identity section](https://docs.aws.amazon.com/appsync/latest/devguide/resolver-context-reference-js.html)).

### createContext

Use `createContext` to enrich the resolver context once per request. Its return value is shallow-merged into the base context, making it available to every resolver. This is the recommended way to resolve per-request values like a `userId` from Cognito:

```ts
import { createAppSyncResolverHandler } from '@ttoss/appsync-api';
import { schemaComposer } from './schemaComposer';
import { getUserIdFromCognitoSub } from './auth';

export const handler = createAppSyncResolverHandler({
  schemaComposer,
  createContext: async ({ identity }) => ({
    userId: await getUserIdFromCognitoSub(identity?.sub),
  }),
});
```

Every resolver then receives `context.userId` without having to derive it individually.

### Resolver `info` and projection

Resolvers receive AppSync's own `info` (`fieldName`, `parentTypeName`, `variables`, `selectionSetList`, `selectionSetGraphQL`) extended with the `GraphQLResolveInfo` fields graphql-compose reads: `fieldNodes`, `fragments`, `returnType`, `parentType`, `schema` and `variableValues`. `fieldNodes` is parsed from `selectionSetGraphQL`, so a resolver's `projection` reflects the client's selection. This is what lets `composeWithConnection` run its count resolver when the client selects `count`.

Two AppSync limits carry over:

- AppSync does not expand named fragment spreads in `selectionSetGraphQL`. Each spread is replaced by the fields `selectionSetList` lists at the same path, and `selectionSetList` names aliased fields by their alias, so a field selected only through a spread is projected under its alias.
- If `selectionSetGraphQL` is missing or cannot be parsed, the resolver gets the plain AppSync `info` and an empty `projection`.

### Middlewares

You can use [`graphql-middleware`](https://github.com/dimatill/graphql-middleware)-compatible middlewares via the `middlewares` option. Each middleware wraps the resolver — code before `resolve()` runs **before** the resolver, code after runs **after**.

In AppSync, each Lambda invocation handles a single field, so a middleware runs exactly once per request.
Use `middlewares` for authorization rules or cross-cutting logic (logging, tracing). Combine with `createContext` for per-request context enrichment:

|                     | `createContext`                                            | `middlewares`                                                      |
| ------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------ |
| Runs                | Once per request                                           | Once per resolver call                                             |
| Purpose             | Enrich context (e.g. `userId`)                             | Auth rules, logging, before/after logic                            |
| Can block execution | On error (request fails if `createContext` rejects/throws) | Yes (can conditionally block by not calling `resolve` or throwing) |

#### Authorization with GraphQL Shield

Use [GraphQL Shield](https://the-guild.dev/graphql/shield) to add authorization rules:

```ts
import { allow, deny, shield } from '@ttoss/graphql-api/shield';

const permissions = shield(
  {
    Query: { '*': deny, me: allow },
  },
  { fallbackRule: deny }
);

export const handler = createAppSyncResolverHandler({
  schemaComposer,
  middlewares: [permissions],
});
```

### Error Handling

**`GraphQLError.extensions` never reaches the client.** Because AppSync invokes this handler as a Direct Lambda Resolver, each field runs as its own Lambda invocation. A resolver error — thrown directly, or returned as an `Error`/`GraphQLError`, which this handler re-throws — leaves the Lambda as an unhandled invocation exception, and the Node.js runtime serializes that exception into only `error.name` (exposed by AppSync as `errorType`) and `error.message`; every other property, including `extensions`, is dropped before AppSync builds the response. AppSync's `errorInfo` field — [documented by AWS as the channel for structured error data in Direct Lambda Resolvers](https://docs.aws.amazon.com/appsync/latest/devguide/tutorial-lambda-resolvers.html) — stays `null` for the same reason: nothing in this handler ever sets it. Unit tests that call resolvers via `graphql()` directly never exercise this path, so they won't catch it either.

To get structured error data to the client, encode it in `error.name` — the one property confirmed, against a real deployed AppSync API, to survive this boundary. Returning (never throwing) an object shaped like AWS's Direct Lambda Resolver error contract is a second, theoretically viable option: since a normal return value skips the unhandled-exception path entirely, `errorInfo` should reach the client. But that path is only an inference from AWS's documented contract for Direct Lambda Resolvers — it has **not** been verified against a real deployment of this handler. Confirm it independently before relying on it in production:

```typescript
// ❌ extensions is silently dropped — this becomes an unhandled Lambda exception.
throw new GraphQLError('Invalid input', {
  extensions: { code: 'EXPECTED' },
});

// ✅ error.name survives — AppSync exposes it as `errorType`.
// Verified live against a production Direct Lambda Resolver deployment.
const error = new Error('Invalid input');
error.name = 'EXPECTED';
throw error;

// ⚠️ or return (never throw) the Direct Lambda Resolver error contract.
// Inferred from AWS's documented contract, NOT verified live — confirm
// errorInfo actually reaches the client before relying on this.
return {
  errorType: 'EXPECTED',
  errorMessage: 'Invalid input',
  data: null,
  errorInfo: { code: 'EXPECTED' },
};
```

### Localized errors

`createAppSyncI18nMiddleware` renders a thrown (or returned) [`LocalizedError`](https://ttoss.dev/docs/modules/packages/i18n-core/) in the request locale before it leaves the Lambda. Only `error.name` (AppSync's `errorType`) and `error.message` survive the Direct Lambda boundary, so the error is rewritten in place: `message` becomes the rendered text, `name` becomes `errorType({ code, name })`. Everything else passes through untouched.

```ts
import {
  createAppSyncI18nMiddleware,
  createAppSyncResolverHandler,
} from '@ttoss/appsync-api';
import { createCatalog } from '@ttoss/i18n-core';

const catalog = createCatalog({
  supported: ['pt-BR', 'en'],
  fallback: 'pt-BR',
  defaultLocale: 'pt-BR',
  load: async (locale) =>
    (await import(`../i18n/compiled/${locale}.json`)).default,
});

export const handler = createAppSyncResolverHandler({
  schemaComposer,
  middlewares: [
    // First, so it also sees errors thrown by the middlewares after it.
    createAppSyncI18nMiddleware({
      catalog,
      // Default: the request's Accept-Language (see `getRequestLocale`).
      getLocale: ({ context }) => context.user?.locale,
      // Default: the bare code. Keep the class visible instead:
      errorType: ({ name, code }) => `${name}[${code}]`,
    }),
    authorizationMiddleware,
  ],
});
```

The error object is kept, so markers such as the `expected` flag of [`@ttoss/errors`](https://www.npmjs.com/package/@ttoss/errors) still reach your reporting. If the catalog cannot be loaded, the error is rethrown unrendered.

#### Errors that carry only a code

A domain package that holds no copy throws a `code` and the `values` its message needs ([`@ttoss/errors`](https://www.npmjs.com/package/@ttoss/errors)), with no `messageRef`. `resolveMessageRef` maps such an error to a reference, which is then attached and rendered like any other:

```ts
import { fmt, msg } from '@ttoss/i18n-core';

const errorCopy = {
  MESSAGE_TOO_LONG: (values: { limit: number }) => {
    return msg(messages.messageTooLong, { limit: values.limit });
  },
  INPUT_INVALID: (values: { failures: { label: string }[] }) => {
    return msg(messages.inputInvalid, {
      fields: fmt.list({ items: values.failures.map((f) => f.label) }),
    });
  },
} satisfies Record<DomainErrorCode, (values: never) => MessageRef>;

createAppSyncI18nMiddleware({
  catalog,
  resolveMessageRef: ({ error }) => {
    return errorCopy[error.code]?.(error.values);
  },
});
```

It is called only for an `Error` with a string `code` and no `messageRef`, thrown or returned. Return `undefined` for a code you do not map, and the error passes through with its own message. A reference already attached, such as a resolver's override, is never replaced. If the hook throws or returns something that is not a reference, the error passes through unchanged.

### Disabling GraphQL introspection

`introspectionConfig` sets `IntrospectionConfig` on the `AWS::AppSync::GraphQLApi`. With `'DISABLED'`, AppSync rejects `__schema` and `__type` queries. Omitted, AppSync keeps its default (`ENABLED`).

```ts
export const template = createApiTemplate({
  schemaComposer,
  introspectionConfig:
    process.env.ENVIRONMENT === 'Production' ? 'DISABLED' : 'ENABLED',
});
```

### Custom domain name

You can add a custom domain name to your API using the `customDomain` option.

```ts
import { createApiTemplate } from '@ttoss/appsync-api';

export const handler = createApiTemplate({
  schemaComposer,
  customDomain: {
    domainName: 'api.example.com', // required
    certificateArn: {
      'Fn::ImportValue': 'AppSyncDomainCertificateArn',
    }, // required
  },
});
```

If your domain is on Route53, you can use the option `customDomain.hostedZoneName` to create the required DNS records.

```ts
import { createApiTemplate } from '@ttoss/appsync-api';

export const template = createApiTemplate({
  schemaComposer,
  customDomain: {
    domainName: 'api.example.com', // required
    certificateArn: {
      'Fn::ImportValue': 'AppSyncDomainCertificateArn',
    }, // required
    hostedZoneName: 'example.com.', // optional
  },
});
```

### Subscriptions

AppSync subscriptions are triggered by mutations. The recommended pattern to push events from your backend is:

1. **Define the subscription in your schema** — use the `@aws_subscribe` directive to link a subscription field to a mutation. Because this is an AppSync-specific directive, you must add it via raw SDL on the `schemaComposer`:

```typescript
import { schemaComposer } from '@ttoss/graphql-api';

// Add a NONE-source mutation and a subscription that listens to it
schemaComposer.addTypeDefs(/* GraphQL */ `
  type Message {
    content: String!
    author: String!
  }

  extend type Mutation {
    sendMessage(content: String!, author: String!): Message!
  }

  extend type Subscription {
    onMessage: Message @aws_subscribe(mutations: ["sendMessage"])
  }
`);
```

2. **Register the mutation as a NONE data-source resolver** — pass `noneDataSourceResolvers` to `createApiTemplate`. AppSync will handle these mutations with a pass-through resolver (no Lambda invocation) and automatically push the payload to subscribers.

```typescript
import { createApiTemplate } from '@ttoss/appsync-api';
import { schemaComposer } from './schemaComposer';

const template = createApiTemplate({
  schemaComposer,
  dataSource: {
    roleArn: importValueFromParameter('AppSyncLambdaDataSourceIAMRoleArn'),
  },
  lambdaFunction: {
    roleArn: importValueFromParameter('AppSyncLambdaFunctionIAMRoleArn'),
  },
  noneDataSourceResolvers: [{ typeName: 'Mutation', fieldName: 'sendMessage' }],
});

export default template;
```

3. **Trigger the subscription from your backend** — use `appSyncClient.mutate()` from `@ttoss/aws-appsync-nodejs` to call the mutation. AppSync processes it through the NONE data source and pushes the result to all active subscribers.

```typescript
import { appSyncClient } from '@ttoss/aws-appsync-nodejs';

appSyncClient.setConfig({
  endpoint: process.env.APPSYNC_ENDPOINT!,
});

await appSyncClient.mutate(
  /* GraphQL */ `
    mutation SendMessage($content: String!, $author: String!) {
      sendMessage(content: $content, author: $author) {
        content
        author
      }
    }
  `,
  { content: 'Hello!', author: 'Alice' }
);
```

> **How it works:** the `@aws_subscribe(mutations: ["sendMessage"])` directive tells AppSync to publish the mutation result to every client subscribed to `onMessage`. The mutation itself uses a NONE data source — AppSync simply forwards `$ctx.args` as the result, so there is no Lambda invocation for the trigger. This is the recommended approach described in the [AWS AppSync documentation](https://docs.aws.amazon.com/appsync/latest/eventapi/publish-http.html) and [AWS community resources](https://stackoverflow.com/questions/57610072/aws-appsync-subscriptions-without-mutations).

### Enhanced subscription filtering

By default, every client subscribed to `onMessage` receives every event. With **enhanced filtering**, clients pass arguments to the subscription field and AppSync uses those values as server-side filters — only events whose mutation result matches the subscriber's arguments are delivered.

This is achieved by adding arguments to the subscription field. AppSync automatically compares the argument values provided at subscribe time against the corresponding fields in the mutation result and skips delivery when they do not match.

**Schema changes:**

```typescript
schemaComposer.addTypeDefs(/* GraphQL */ `
  type FarmNotification {
    farmId: ID!
    message: String!
  }

  extend type Mutation {
    publishFarmNotification(farmId: ID!, message: String!): FarmNotification!
  }

  extend type Subscription {
    onFarmNotification(farmId: ID!): FarmNotification
      @aws_subscribe(mutations: ["publishFarmNotification"])
  }
`);
```

Register the mutation as a NONE data-source resolver:

```typescript
const template = createApiTemplate({
  schemaComposer,
  noneDataSourceResolvers: [
    { typeName: 'Mutation', fieldName: 'publishFarmNotification' },
  ],
  // ... other config
});
```

When `publishFarmNotification(farmId: "farm-1", message: "Hello")` is called:

- Clients subscribed with `onFarmNotification(farmId: "farm-1")` receive the event.
- Clients subscribed with `onFarmNotification(farmId: "farm-2")` do **not** receive the event.

> AppSync enhanced filtering is documented in the [AWS blog post on AppSync subscription filtering](https://aws.amazon.com/blogs/mobile/appsync-enhanced-filtering/).

### Using subscriptions with Relay

Use the [`useSubscription`](https://relay.dev/docs/api-reference/use-subscription/) hook from `react-relay`. Pass the filter arguments in `variables` — AppSync uses them to match events server-side.

```tsx
import * as React from 'react';
import { graphql, useSubscription } from 'react-relay';
import type { GraphQLSubscriptionConfig } from 'relay-runtime';

import type { FarmNotificationSubscription } from './__generated__/FarmNotificationSubscription.graphql';

const farmNotificationSubscription = graphql`
  subscription FarmNotificationSubscription($farmId: ID!) {
    onFarmNotification(farmId: $farmId) {
      farmId
      message
    }
  }
`;

export const FarmNotifications = ({ farmId }: { farmId: string }) => {
  const config = React.useMemo<
    GraphQLSubscriptionConfig<FarmNotificationSubscription>
  >(
    () => ({
      subscription: farmNotificationSubscription,
      variables: { farmId }, // AppSync filters: only events with this farmId are delivered
      onNext: (data) => {
        console.log('Received notification:', data?.onFarmNotification);
      },
      onError: (error) => {
        console.error('Subscription error:', error);
      },
    }),
    [farmId]
  );

  useSubscription(config);

  return null;
};
```

> **Relay compiler:** run `relay-compiler` after updating the schema so it generates the `__generated__/FarmNotificationSubscription.graphql.ts` file with TypeScript types. Your Relay `Network` must also be configured with a WebSocket `subscribeFunction` that connects to the AppSync real-time endpoint.

### Triggering subscriptions from a Lambda with AWS IAM

When a backend Lambda triggers a mutation to push a real-time event, AppSync needs to authorize that call. **AWS IAM** is the recommended approach: the Lambda's execution role is granted `appsync:GraphQL` permission and AppSync trusts the AWS Signature V4 request.

See the [AWS documentation on multiple authorization types](https://aws.amazon.com/blogs/mobile/using-multiple-authorization-types-with-aws-appsync-graphql-apis/) for background.

1. **Enable `AWS_IAM` as an additional authentication provider** in `createApiTemplate`:

```typescript
const template = createApiTemplate({
  schemaComposer,
  additionalAuthenticationProviders: ['AWS_IAM'],
  noneDataSourceResolvers: [
    { typeName: 'Mutation', fieldName: 'publishFarmNotification' },
  ],
  // ... other config
});
```

2. **Trigger the mutation from Lambda** using `appSyncClient` from `@ttoss/aws-appsync-nodejs`. When no `apiKey` is provided, the client automatically signs the request with the Lambda execution role's IAM credentials via AWS Signature V4:

```typescript
import { appSyncClient } from '@ttoss/aws-appsync-nodejs';

appSyncClient.setConfig({
  endpoint: process.env.APPSYNC_ENDPOINT!,
  // No apiKey — uses the Lambda execution role's IAM credentials automatically
});

await appSyncClient.mutate(
  /* GraphQL */ `
    mutation PublishFarmNotification($farmId: ID!, $message: String!) {
      publishFarmNotification(farmId: $farmId, message: $message) {
        farmId
        message
      }
    }
  `,
  { farmId: 'farm-1', message: 'Sensor alert: temperature above threshold' }
);
```

3. **Grant the Lambda execution role `appsync:GraphQL` permission** in IAM:

```json
{
  "Effect": "Allow",
  "Action": ["appsync:GraphQL"],
  "Resource": "arn:aws:appsync:<region>:<account-id>:apis/<api-id>/*"
}
```

> If you provide explicit credentials (e.g. from a cross-account role), pass them as `credentials: { accessKeyId, secretAccessKey, sessionToken }` to `setConfig`. See the [`@ttoss/aws-appsync-nodejs` documentation](/docs/modules/packages/aws-appsync-nodejs/) for details.
