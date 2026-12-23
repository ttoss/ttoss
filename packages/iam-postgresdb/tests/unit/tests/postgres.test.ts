import type { StartedPostgreSqlContainer } from '@testcontainers/postgresql';
import { PostgreSqlContainer } from '@testcontainers/postgresql';
import {
  type Condition,
  createIam,
  type FilteredRow,
  type ListedRows,
  matchesRow,
  type RowFilter,
  type Statement,
} from '@ttoss/iam';
import { DataTypes, Model, Sequelize } from 'sequelize';
import { type RowColumns, toSequelizeWhere } from 'src/index';

jest.setTimeout(120000);

/**
 * Every compiled filter must select in PostgreSQL exactly the rows
 * `matchesRow` passes; `@ttoss/iam` proves `matchesRow` equals evaluation.
 */

class Store extends Model {}
class Item extends Model {}

let sequelize: Sequelize;
let container: StartedPostgreSqlContainer | undefined;

const iam = createIam({
  prefix: 'srn:',
  pathAliasRootType: 'project',
  variables: ['iam:ActorId'],
  modules: [],
});

const ROOT = { type: 'project', id: 'prj_a' };

const BAGS: (Record<string, string> | null)[] = [
  { team: 'red' },
  { team: 'rex', 'a/b': 'x"y' },
  { team: 'r_d' },
  { team: '50%' },
  { team: 'back\\slash' },
  { $cost: 'red' },
  {},
  null,
];

type Row = FilteredRow & { key: number };

const PARENTS = ['mst_1', 'mst_2', 'ms%3', 'mst_x'];
const IDS = ['fil_1', 'fil_2', 'fil_10', 'f_l%1', 'f\\1', 'mem_1'];
const PATHS = ['/docs/a.md', '/docs/sub/b c.md', '/docs/100%.md', '/x_y', null];

const ROWS: Row[] = IDS.flatMap((id, i) => {
  return PATHS.map((path, j) => {
    const p = (i + j) % PARENTS.length;
    return {
      key: i * PATHS.length + j,
      id,
      path,
      parentId: PARENTS[p],
      tags: BAGS[(i * 3 + j) % BAGS.length],
      parentTags: BAGS[p % BAGS.length],
      systemTags: BAGS[(i + j * 2 + 1) % BAGS.length],
      parentSystemTags: BAGS[(p + 2) % BAGS.length],
    };
  });
});

const COLUMNS: RowColumns = {
  id: { column: 'publicId' },
  path: { column: 'path' },
  tags: { column: 'tags', alias: 'Item' },
  parentId: { column: 'publicId', alias: 'store' },
  parentTags: { column: 'tags', alias: 'store' },
};

const connect = async (): Promise<Sequelize> => {
  const url = process.env.TEST_DATABASE_URL;
  if (url) return new Sequelize(url, { logging: false });
  container = await new PostgreSqlContainer('postgres:16-alpine').start();
  return new Sequelize(container.getConnectionUri(), { logging: false });
};

beforeAll(async () => {
  sequelize = await connect();
  Store.init(
    {
      publicId: { type: DataTypes.STRING, allowNull: false },
      tags: { type: DataTypes.JSONB },
      systemTags: { type: DataTypes.JSONB },
    },
    { sequelize, underscored: true, tableName: 'iam_stores' }
  );
  Item.init(
    {
      key: { type: DataTypes.INTEGER, allowNull: false },
      publicId: { type: DataTypes.STRING, allowNull: false },
      path: { type: DataTypes.STRING },
      tags: { type: DataTypes.JSONB },
      systemTags: { type: DataTypes.JSONB },
    },
    { sequelize, underscored: true, tableName: 'iam_items' }
  );
  Item.belongsTo(Store, { as: 'store', foreignKey: 'storeId' });
  await sequelize.sync({ force: true });
  const stores = await Store.bulkCreate(
    PARENTS.map((publicId, p) => {
      return {
        publicId,
        tags: BAGS[p % BAGS.length],
        systemTags: BAGS[(p + 2) % BAGS.length],
      };
    })
  );
  await Item.bulkCreate(
    ROWS.map((row) => {
      return {
        key: row.key,
        publicId: row.id,
        path: row.path,
        tags: row.tags,
        systemTags: row.systemTags,
        storeId: stores[PARENTS.indexOf(row.parentId ?? '')].get('id'),
      };
    })
  );
});

afterAll(async () => {
  await sequelize?.close();
  await container?.stop();
});

/** The row's own columns, unqualified, for a query that joins nothing. */
const ROW_COLUMNS: RowColumns = {
  id: { column: 'publicId' },
  path: { column: 'path' },
  tags: { column: 'tags' },
};

const reads = (filter: RowFilter, name: string): boolean => {
  return JSON.stringify(filter).includes(name);
};

const query = (filter: RowFilter, joined: boolean) => {
  if (!joined) {
    return Item.findAll({
      attributes: ['key'],
      where: toSequelizeWhere({ filter, columns: ROW_COLUMNS }),
    });
  }
  return Item.findAll({
    attributes: ['key'],
    where: toSequelizeWhere({ filter, columns: COLUMNS }),
    include: [{ model: Store, as: 'store', attributes: [] }],
    subQuery: false,
  });
};

const selected = async (
  filter: RowFilter,
  joined = true
): Promise<number[]> => {
  const found = await query(filter, joined);
  return found
    .map((row) => {
      return Number(row.get('key'));
    })
    .sort((a, b) => {
      return a - b;
    });
};

const expected = (filter: RowFilter): number[] => {
  return ROWS.filter((row) => {
    return matchesRow({ filter, row });
  }).map((row) => {
    return row.key;
  });
};

const LEAVES: { title: string; filter: RowFilter }[] = [
  { title: 'all', filter: { kind: 'all' } },
  { title: 'none', filter: { kind: 'none' } },
  ...['fil_1', 'fil_?', 'f_l%*', 'f\\*', '*1*', 'mst_?', 'ms%3'].flatMap(
    (glob) => {
      return (['id', 'parentId'] as const).map((field) => {
        return {
          title: `${field} ${glob}`,
          filter: { kind: 'id', field, glob } as RowFilter,
        };
      });
    }
  ),
  ...[
    '^/',
    '^/docs(/|$)',
    '^/docs/[^/]*\\.md(/|$)',
    '^/docs/100%\\.md(/|$)',
  ].map((regex) => {
    return {
      title: `path ${regex}`,
      filter: { kind: 'path', regex } as RowFilter,
    };
  }),
  ...(['row', 'parent', 'rowSystem', 'parentSystem'] as const).flatMap(
    (source) => {
      return [
        ...['red', 'r_d', '50%', 'back\\slash'].map((value) => {
          return {
            title: `${source} team = ${value}`,
            filter: {
              kind: 'tagEquals',
              source,
              key: 'team',
              value,
            } as RowFilter,
          };
        }),
        {
          title: `${source} a/b = x"y`,
          filter: {
            kind: 'tagEquals',
            source,
            key: 'a/b',
            value: 'x"y',
          } as RowFilter,
        },
        ...['re*', 'r?d', '*%', '*', '', 'back\\*'].map((pattern) => {
          return {
            title: `${source} team like ${pattern}`,
            filter: {
              kind: 'tagLike',
              source,
              key: 'team',
              pattern,
            } as RowFilter,
          };
        }),
        {
          title: `${source} $cost like r*`,
          filter: {
            kind: 'tagLike',
            source,
            key: '$cost',
            pattern: 'r*',
          } as RowFilter,
        },
        {
          title: `${source} missing like *`,
          filter: {
            kind: 'tagLike',
            source,
            key: 'nope',
            pattern: '*',
          } as RowFilter,
        },
      ];
    }
  ),
];

const leaf = (title: string): RowFilter => {
  const found = LEAVES.find((entry) => {
    return entry.title === title;
  });
  if (!found) throw new Error(title);
  return found.filter;
};

LEAVES.push(
  {
    title: 'or of a tag and a path',
    filter: {
      kind: 'or',
      filters: [leaf('row team like re*'), leaf('path ^/docs(/|$)')],
    },
  },
  {
    title: 'and of a parent and a negated tag',
    filter: {
      kind: 'and',
      filters: [
        leaf('parentId mst_?'),
        { kind: 'not', filter: leaf('parent team = red') },
      ],
    },
  }
);

describe('a leaf and its negation select what matchesRow passes', () => {
  test.each(LEAVES)('$title', async ({ filter }) => {
    expect(await selected(filter)).toEqual(expected(filter));
    const negated: RowFilter = { kind: 'not', filter };
    expect(await selected(negated)).toEqual(expected(negated));
    if (!reads(filter, '"parent')) {
      expect(await selected(negated, false)).toEqual(expected(negated));
    }
  });
});

const PATTERNS = [
  '*',
  'srn:project/prj_a/file/fil_1',
  'srn:project/prj_a/file/f*',
  'srn:project/prj_a/memory_store/mst_?/file/*',
  'srn:project/prj_a/memory_store/ms%253',
  'srn:project/prj_a/**/fil_1*',
  'srn:project/prj_a/path/docs/**',
  'srn:project/prj_a/path/docs/*.md',
  'srn:project/prj_a/path/docs/100%25.md',
  'srn:project/prj_a/path/docs/sub/b%20c.md',
  'srn:**/path/**/b*',
  'srn:project/prj_b',
  'not a pattern',
];

const CONDITIONS: (Condition | undefined)[] = [
  undefined,
  { StringEquals: { 'iam:ResourceTag/team': 'red' } },
  { StringNotEquals: { 'iam:ResourceTag/team': 'red' } },
  { StringLike: { 'iam:ResourceTag/team': 'r*' } },
  { StringLike: { 'iam:ResourceTag/team': '*' } },
  { StringEquals: { 'iam:ResourceType': 'file' } },
  { StringEquals: { 'iam:ResourceTag/owner': '${iam:ActorId}' } },
  // An operator nothing knows, which a caller skipping validation can store.
  Object.fromEntries([['NumericEquals', { 'iam:ResourceTag/team': 'r*' }]]),
  { StringEquals: { 'iam:SystemTag/team': 'red' } },
  { StringNotEquals: { 'iam:SystemTag/team': 'red' } },
  { StringLike: { 'iam:SystemTag/team': 'r*' } },
  {
    StringEquals: { 'iam:SystemTag/team': 'red' },
    StringNotEquals: { 'iam:ResourceTag/team': 'red' },
  },
];

const LISTS: { title: string; list: ListedRows }[] = [
  {
    title: 'across tagged parents',
    list: {
      root: ROOT,
      resourceType: 'file',
      parent: { type: 'memory_store' },
      hasPath: true,
      rowTagged: true,
      parentTagged: true,
      rowSystemTagged: true,
      parentSystemTagged: true,
    },
  },
  {
    title: 'a flat tagged type with paths',
    list: { root: ROOT, resourceType: 'file', hasPath: true, rowTagged: true },
  },
];

const statement = (
  effect: Statement['effect'],
  resource: string,
  condition?: Condition
): Statement => {
  return { effect, action: ['files:*'], resource: [resource], condition };
};

const COMPILED = LISTS.flatMap(({ title, list }) => {
  return PATTERNS.flatMap((pattern) => {
    return CONDITIONS.flatMap((condition, c) => {
      return [
        [statement('Allow', pattern, condition)],
        [
          { effect: 'Allow', action: ['*'] } as Statement,
          statement('Deny', pattern, condition),
        ],
      ].map((statements) => {
        return {
          title: `${title}: ${statements.at(-1)?.effect} ${pattern} #${c}`,
          filter: iam.compileRowFilter({
            policies: [[{ owner: 'top', document: { statement: statements } }]],
            action: 'files:GetFile',
            list,
          }),
        };
      });
    });
  });
});

describe('a compiled filter selects what matchesRow passes', () => {
  test.each(COMPILED)('$title', async ({ filter }) => {
    expect(await selected(filter)).toEqual(expected(filter));
  });
});
