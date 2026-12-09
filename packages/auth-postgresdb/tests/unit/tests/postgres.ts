import {
  PostgreSqlContainer,
  type StartedPostgreSqlContainer,
} from '@testcontainers/postgresql';
import { type ModelCtor, Sequelize } from '@ttoss/postgresdb';

/**
 * Connects the models to a real Postgres, `TEST_DATABASE_URL` when set, a
 * throwaway container otherwise, and recreates their tables.
 */
export const startPostgres = async ({
  models,
}: {
  models: ModelCtor[];
}): Promise<{ stop: () => Promise<void> }> => {
  let container: StartedPostgreSqlContainer | undefined;
  let url = process.env.TEST_DATABASE_URL;
  if (!url) {
    container = await new PostgreSqlContainer('postgres:16-alpine').start();
    url = container.getConnectionUri();
  }
  const sequelize = new Sequelize(url, {
    logging: false,
    define: { underscored: true },
    models,
    pool: { max: 20 },
  });
  for (const model of models) {
    await model.sync({ force: true });
  }
  return {
    stop: async () => {
      await sequelize.close();
      await container?.stop();
    },
  };
};
