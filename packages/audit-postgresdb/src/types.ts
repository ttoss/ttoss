/**
 * What the sink needs from a connection: a `pg` `Pool`, `Client` or
 * `PoolClient` fits as is. Values bind as `$1`, `$2`, ….
 */
export type PostgresQueryable = {
  query: (
    text: string,
    values?: unknown[]
  ) => Promise<{ rows: Record<string, unknown>[] }>;
};
