import {
  PostgreSqlContainer,
  type StartedPostgreSqlContainer,
} from '@testcontainers/postgresql';
import { Pool } from 'pg';

/** `TEST_DATABASE_URL` when set, a throwaway container otherwise. */
export const startDatabase = async (): Promise<{
  pool: Pool;
  stop: () => Promise<void>;
}> => {
  let container: StartedPostgreSqlContainer | undefined;
  let url = process.env.TEST_DATABASE_URL;
  if (!url) {
    container = await new PostgreSqlContainer('postgres:16-alpine').start();
    url = container.getConnectionUri();
  }
  const pool = new Pool({ connectionString: url });
  return {
    pool,
    stop: async () => {
      await pool.end();
      await container?.stop();
    },
  };
};

export const uniqueTable = (prefix: string): string => {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
};
