import { createIam } from '@ttoss/iam';
import { Op } from 'sequelize';
import {
  columnRef,
  compilePolicyWhere,
  globToLike,
  hasPolicyConstraints,
  referencesAssociation,
  toSequelizeWhere,
} from 'src/index';

const iam = createIam({ prefix: 'srn:', modules: [] });

describe('columnRef', () => {
  test('names a root attribute as is and an association field underscored', () => {
    expect(columnRef({ column: 'publicId' })).toBe('publicId');
    expect(columnRef({ column: 'publicId', alias: 'store' })).toBe(
      '$store.public_id$'
    );
  });
});

describe('globToLike', () => {
  test('escapes LIKE metacharacters before translating the glob', () => {
    expect(globToLike('a_b%c\\d*e?')).toBe('a\\_b\\%c\\\\d%e_');
  });
});

describe('toSequelizeWhere', () => {
  test('renders all as no restriction and none as FALSE', () => {
    expect(
      toSequelizeWhere({
        filter: { kind: 'all' },
        columns: { id: { column: 'id' } },
      })
    ).toEqual({});
    const none = toSequelizeWhere({
      filter: { kind: 'none' },
      columns: { id: { column: 'id' } },
    });
    expect(hasPolicyConstraints(none)).toBe(true);
  });

  test('an exact id is an equality, a glob a LIKE', () => {
    const columns = { id: { column: 'publicId' } };
    expect(
      toSequelizeWhere({
        filter: { kind: 'id', field: 'id', glob: 'fil_1' },
        columns,
      })
    ).toEqual({ publicId: 'fil_1' });
    expect(
      toSequelizeWhere({
        filter: { kind: 'id', field: 'id', glob: 'fil_*' },
        columns,
      })
    ).toEqual({ publicId: { [Op.like]: 'fil\\_%' } });
  });

  test.each([
    [{ kind: 'id', field: 'parentId', glob: 'x' }, 'parentId'],
    [{ kind: 'path', regex: '^/' }, 'path'],
    [{ kind: 'tagEquals', source: 'row', key: 'k', value: 'v' }, 'tags'],
    [
      { kind: 'tagLike', source: 'parent', key: 'k', pattern: '*' },
      'parentTags',
    ],
    [
      { kind: 'tagEquals', source: 'parentSystem', key: 'k', value: 'v' },
      'parentSystemTags',
    ],
  ] as const)('refuses %j without its column', (filter, name) => {
    expect(() => {
      return toSequelizeWhere({ filter, columns: { id: { column: 'id' } } });
    }).toThrow(`needs the '${name}' column`);
  });
});

describe('system tags', () => {
  const filter = {
    kind: 'tagEquals',
    source: 'rowSystem',
    key: 'k',
    value: 'v',
  } as const;

  test('default to the system_tags column beside the tags', () => {
    expect(
      toSequelizeWhere({ filter, columns: { id: { column: 'id' } } })
    ).toEqual(
      toSequelizeWhere({
        filter,
        columns: {
          id: { column: 'id' },
          systemTags: { column: 'system_tags' },
        },
      })
    );
    const parent = { ...filter, source: 'parentSystem' } as const;
    expect(
      toSequelizeWhere({
        filter: parent,
        columns: {
          id: { column: 'id' },
          parentTags: { column: 'tags', alias: 'store' },
        },
      })
    ).toEqual(
      toSequelizeWhere({
        filter: parent,
        columns: {
          id: { column: 'id' },
          parentSystemTags: { column: 'system_tags', alias: 'store' },
        },
      })
    );
  });

  test('read a configured column', () => {
    const where = toSequelizeWhere({
      filter,
      columns: { id: { column: 'id' }, systemTags: { column: 'platformTags' } },
    });
    const [, test] = Reflect.get(where, Op.and) as object[];
    expect(Object.keys(test)).toEqual(['platformTags']);
  });
});

describe('policyWhere readers', () => {
  test('hasPolicyConstraints sees symbol-keyed clauses', () => {
    expect(hasPolicyConstraints({})).toBe(false);
    expect(hasPolicyConstraints({ [Op.and]: [] })).toBe(true);
    expect(hasPolicyConstraints(undefined)).toBe(false);
    expect(hasPolicyConstraints(null)).toBe(false);
    expect(hasPolicyConstraints([])).toBe(true);
  });

  test('referencesAssociation finds a nested $alias.column$', () => {
    expect(
      referencesAssociation({
        [Op.or]: [{ id: 'a' }, { [Op.and]: [{ '$store.tags$': 1 }] }],
      })
    ).toBe(true);
    expect(referencesAssociation({ [Op.or]: [{ id: 'a' }] })).toBe(false);
    expect(referencesAssociation('x')).toBe(false);
    expect(referencesAssociation(new Date())).toBe(false);
  });
});

describe('compilePolicyWhere', () => {
  const list = { root: { type: 'project', id: 'prj_a' }, resourceType: 'file' };
  const columns = { id: { column: 'publicId' } };

  test('reports no access when nothing is allowed', () => {
    const compiled = compilePolicyWhere({
      iam,
      policies: [],
      action: 'files:GetFile',
      list,
      columns,
    });
    expect(compiled.hasAccess).toBe(false);
    expect(hasPolicyConstraints(compiled.where)).toBe(true);
  });

  test('compiles an allow on one id', () => {
    expect(
      compilePolicyWhere({
        iam,
        policies: [
          [
            {
              owner: 'top',
              document: {
                statement: [
                  {
                    effect: 'Allow',
                    action: ['files:*'],
                    resource: ['srn:project/prj_a/file/fil_1'],
                  },
                ],
              },
            },
          ],
        ],
        action: 'files:GetFile',
        list,
        columns,
      })
    ).toEqual({ where: { publicId: 'fil_1' }, hasAccess: true });
  });
});
