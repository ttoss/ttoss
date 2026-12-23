import type { StartedPostgreSqlContainer } from '@testcontainers/postgresql';
import { PostgreSqlContainer } from '@testcontainers/postgresql';
import {
  matchesMetadataFilter,
  type MetadataFilter,
  readMetadataFilter,
} from '@ttoss/metadata';
import { DataTypes, Model, Op, Sequelize } from 'sequelize';
import { toMetadataWhere } from 'src/index';

jest.setTimeout(120000);

/** `matchesMetadataFilter` is the meaning; PostgreSQL must select the same rows. */

class Item extends Model {}

let sequelize: Sequelize;
let container: StartedPostgreSqlContainer | undefined;

const VALUES: unknown[] = [
  1,
  2,
  -1.5,
  1e21,
  '1',
  '',
  'a',
  'B',
  'b',
  'é',
  '50%',
  '50x',
  'a_b',
  'back\\slash',
  `quo'te"`,
  ':name $1 ?',
  '\uFFFD',
  '😀',
  '2026-02-01',
  true,
  false,
  null,
  ['a', 1],
  { a: 1 },
];

const FIELDS = ['f', `we'ird "k" ? :x $1`, 'a.b', '__proto__'];

const BAGS: (Record<string, unknown> | null)[] = [
  null,
  {},
  ...FIELDS.flatMap((field) => {
    return VALUES.map((value, i) => {
      return { [field]: value, other: i % 3 };
    });
  }),
];

const SCALARS = VALUES.filter((value) => {
  return value === null || typeof value !== 'object';
});

const FIELD_TESTS: unknown[] = [
  ...SCALARS,
  ...SCALARS.map((value) => {
    return { neq: value };
  }),
  ...['gt', 'gte', 'lt', 'lte'].flatMap((operator) => {
    return SCALARS.filter((value) => {
      return typeof value === 'string' || typeof value === 'number';
    }).map((value) => {
      return { [operator]: value };
    });
  }),
  ...SCALARS.filter((value) => {
    return typeof value === 'string';
  }).map((value) => {
    return { prefix: value };
  }),
  { in: ['a', 1, null] },
  { not_in: ['a', 1, null] },
  { exists: true },
  { exists: false },
  { gte: 'a', lt: 'c' },
];

const FILTERS: unknown[] = FIELDS.flatMap((field) => {
  return FIELD_TESTS.flatMap((test) => {
    const leaf = { [field]: test };
    return [leaf, { $not: leaf }];
  });
}).concat([
  {},
  { $or: [{ f: { gt: 1 } }, { f: 'a' }], other: { neq: 0 } },
  { $not: { $or: [{ f: { exists: true } }, { other: { lt: 2 } }] } },
  { $and: [{ $not: { f: { prefix: '5' } } }, { f: { gte: '' } }] },
]);

const select = async (filter: MetadataFilter | undefined, column: string) => {
  const rows = await Item.findAll({
    attributes: ['key'],
    where: { [Op.and]: [toMetadataWhere({ filter, column })] },
    order: ['key'],
    raw: true,
  });
  return rows.map((row) => {
    return (row as unknown as { key: number }).key;
  });
};

const expected = (filter: MetadataFilter | undefined) => {
  return BAGS.flatMap((metadata, key) => {
    return matchesMetadataFilter({ filter, metadata }) ? [key] : [];
  });
};

beforeAll(async () => {
  const url = process.env.TEST_DATABASE_URL;
  if (!url) {
    // A linguistic collation, so ordering cannot lean on the database's own.
    container = await new PostgreSqlContainer('postgres:16-alpine')
      .withEnvironment({
        POSTGRES_INITDB_ARGS: '--locale-provider=icu --icu-locale=en-US',
      })
      .start();
  }
  sequelize = new Sequelize(url ?? container!.getConnectionUri(), {
    logging: false,
  });
  Item.init(
    {
      key: { type: DataTypes.INTEGER, primaryKey: true },
      metadata: { type: DataTypes.JSONB },
    },
    {
      sequelize,
      tableName: 'items',
      timestamps: false,
      indexes: [{ using: 'gin', fields: ['metadata'], name: 'items_gin' }],
    }
  );
  await sequelize.sync({ force: true });
  await Item.bulkCreate(
    BAGS.map((metadata, key) => {
      return { key, metadata };
    })
  );
});

afterAll(async () => {
  await sequelize?.close();
  await container?.stop();
});

test('selects exactly the rows the in-memory match passes', async () => {
  const different: unknown[] = [];
  for (const raw of FILTERS) {
    const filter = readMetadataFilter(raw);
    const rows = await select(filter, 'metadata');
    const want = expected(filter);
    if (JSON.stringify(rows) !== JSON.stringify(want)) {
      different.push({ raw, rows, want });
    }
  }
  expect(different).toEqual([]);
});

test('takes a column qualified by its table alias, and no filter', async () => {
  const filter = readMetadataFilter({ f: { gt: 1 }, other: 1 });
  expect(await select(filter, 'Item.metadata')).toEqual(expected(filter));
  expect(await select(undefined, 'metadata')).toHaveLength(BAGS.length);
});

test('an empty group is exact when negated', async () => {
  const all: MetadataFilter = { kind: 'and', filters: [] };
  const none: MetadataFilter = { kind: 'or', filters: [] };
  expect(await select({ kind: 'not', filter: all }, 'metadata')).toEqual([]);
  expect(await select(none, 'metadata')).toEqual([]);
  expect(await select({ kind: 'not', filter: none }, 'metadata')).toHaveLength(
    BAGS.length
  );
});

test('equality and in are answered by a GIN index', async () => {
  const plan = await sequelize.transaction(async (transaction) => {
    await sequelize.query('SET LOCAL enable_seqscan = off', { transaction });
    let sql = '';
    await Item.findAll({
      where: {
        [Op.and]: [
          toMetadataWhere({
            filter: readMetadataFilter({ f: 'a', other: { in: [1, 2] } }),
            column: 'metadata',
          }),
        ],
      },
      transaction,
      logging: (line) => {
        sql = line.replace(/^Executing \([^)]*\): /, '');
      },
    });
    const [rows] = await sequelize.query(`EXPLAIN ${sql}`, { transaction });
    return JSON.stringify(rows);
  });
  expect(plan).toContain('items_gin');
});
