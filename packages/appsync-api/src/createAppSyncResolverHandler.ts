/* eslint-disable @typescript-eslint/no-explicit-any */
import type { BuildSchemaInput } from '@ttoss/graphql-api';
import { buildSchema } from '@ttoss/graphql-api';
import type {
  AppSyncIdentity,
  AppSyncResolverHandler as AwsAppSyncResolverHandler,
  Context,
} from 'aws-lambda';
import { getNullableType, type GraphQLObjectType, isEnumType } from 'graphql';

import { buildResolveInfo } from './buildResolveInfo';

export type AppSyncResolverHandler<
  TArguments,
  TResult,
  TSource = Record<string, any> | null,
> = AwsAppSyncResolverHandler<TArguments, TResult, TSource>;

/**
 * The base context object passed to all AppSync resolvers.
 */
export type BaseAppSyncContext = {
  /** The raw Lambda invocation context. */
  handler: Context;
  /** The AppSync request object (includes headers). */
  request: any;
  /** The caller's identity (Cognito, IAM, Lambda, or OIDC). Null when using API key auth. */
  identity: AppSyncIdentity | null | undefined;
};

/**
 * Optional async function called once per request to enrich the resolver
 * context. The returned object is shallow-merged into the base context and
 * made available to every resolver.
 *
 * Use this for per-request setup such as resolving a `userId` from Cognito.
 * For authorization rules or before/after resolver logic, prefer `middlewares`.
 *
 * @example
 * ```ts
 * createAppSyncResolverHandler({
 *   schemaComposer,
 *   createContext: async ({ identity }) => ({
 *     userId: await getUserIdFromCognitoSub(identity?.sub),
 *   }),
 * });
 * ```
 */
export type CreateContext = (
  baseContext: BaseAppSyncContext
) => Promise<Record<string, any>> | Record<string, any>;

/**
 * Creates a Lambda handler for an AppSync Direct Lambda Resolver.
 *
 * Each GraphQL field is invoked as its own Lambda invocation. A resolver
 * error — thrown, or returned as an `Error`/`GraphQLError` (re-thrown below)
 * — leaves the Lambda as an unhandled exception, so the Node.js runtime only
 * preserves `error.name` (-> `errorType`) and `error.message`; custom
 * properties like `GraphQLError.extensions` do not survive. See the "Error
 * Handling" section in the package README for the workaround.
 *
 * The schema is built once, when this function is called: register every type
 * and resolver on `schemaComposer` before calling it, and call it at module
 * scope, not inside the Lambda handler.
 */
export const createAppSyncResolverHandler = ({
  createContext,
  ...buildSchemaInput
}: BuildSchemaInput & {
  createContext?: CreateContext;
}): AppSyncResolverHandler<any, any, any> => {
  /**
   * Built once per container, never per invocation: every middleware rebuilds
   * the whole schema (`applyMiddleware`), and AppSync invokes the Lambda once
   * per field. Here, and not on the first invocation, because Lambda's init
   * phase has more CPU than a small function's invocations.
   */
  const schema = buildSchema(buildSchemaInput);

  return async (event, appSyncHandlerContext) => {
    /**
     * https://docs.aws.amazon.com/appsync/latest/devguide/resolver-context-reference-js.html
     */
    const { info, arguments: args, source, request } = event;

    const { parentTypeName, fieldName } = info;

    const baseContext: BaseAppSyncContext = {
      handler: appSyncHandlerContext,
      request,
      identity: event.identity,
    };

    const context = createContext
      ? { ...baseContext, ...(await createContext(baseContext)) }
      : baseContext;

    const parentType = schema.getType(parentTypeName) as GraphQLObjectType;

    if (!parentType) {
      throw new Error(`Type ${parentTypeName} not found`);
    }

    const field = parentType.getFields()[fieldName];

    const resolver = field?.resolve;

    if (!resolver) {
      throw new Error(`Resolver for ${parentTypeName}.${fieldName} not found`);
    }

    /**
     * `composeWithConnection` findMany resolver needs sort to be the enum
     * value defined in the enum instead the enum name.
     * For example, if the config `sort.ID_ASC.value` is `{ order : 'ASC' }`,
     * then the value of the argument `sort` enm should be
     * `{ order : 'ASC' }` instead of `'ID_ASC'`.
     *
     * The enum is read from the built schema's own type, never looked up in
     * `schemaComposer`: with `middlewares`, `buildSchema` returns a rebuilt
     * schema whose types `schemaComposer` never registered, and a registry
     * lookup then skipped every enum argument — the default and the value
     * mapping were both lost.
     */
    const argsWithEnumValues = (() => {
      const enumArgs = field.args
        .map((arg) => {
          const type = getNullableType(arg.type);

          if (!isEnumType(type)) {
            return {};
          }

          if (!args[arg.name]) {
            return { [arg.name]: arg.defaultValue };
          }

          const enumValue = type.getValue(args[arg.name]);

          return {
            [arg.name]: enumValue ? enumValue.value : args[arg.name],
          };
        })
        .reduce((acc, curr) => {
          return { ...acc, ...curr };
        }, {});

      /**
       * If `args.sort` has sort name, i.e. `ID_ASC`, then `enumArgs` will
       * replace it with the value of the enum, i.e. `{ order : 'ASC' }`.
       */
      return { ...args, ...enumArgs };
    })();

    const response = await resolver(
      source,
      argsWithEnumValues,
      context,
      buildResolveInfo({ info, schema, parentType, field }) as any
    );

    if (response instanceof Error) {
      throw response;
    }

    return response;
  };
};
