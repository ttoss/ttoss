import {
  type Condition,
  createIam,
  type FilteredRow,
  type ListedRows,
  matchesRow,
  type PolicyOwner,
  type PolicySets,
  type ResourceChain,
  type ResourceLink,
  type Statement,
} from 'src/index';

import { PATTERN_CASES } from '../fixtures/patternCases';

const iam = createIam({
  prefix: 'srn:',
  pathAliasRootType: 'project',
  variables: ['iam:ActorId'],
  modules: [],
});

const ACTION = 'files:GetFile';
const ROOT = { type: 'project', id: 'prj_a' };
const GROUP_LINK: ResourceLink = { ancestor: 'srn:organization/grp_g' };
const NARROW_LINK: ResourceLink = {
  ancestor: 'srn:organization/grp_n',
  actions: ['files:List*'],
};

type Scenario = { title: string; list: ListedRows; rows: FilteredRow[] };

const BAGS: (Record<string, string> | null)[] = [
  { team: 'red' },
  { team: 'blue' },
  { team: 'rex' },
  {},
  null,
];

const SCENARIOS: Scenario[] = [
  {
    title: 'a flat tagged type with paths',
    list: {
      root: ROOT,
      resourceType: 'file',
      hasPath: true,
      rowTagged: true,
      links: [GROUP_LINK, NARROW_LINK],
    },
    rows: ['fil_1', 'fil_2', 'agt_1'].flatMap((id, i) => {
      return ['/docs/a.md', '/docs/sub/b c.md', '/other.txt', null].map(
        (path, j) => {
          return { id, path, tags: BAGS[(i + j) % BAGS.length] };
        }
      );
    }),
  },
  {
    title: 'a tagged type across tagged parents',
    list: {
      root: ROOT,
      resourceType: 'memory',
      parent: { type: 'memory_store' },
      rowTagged: true,
      parentTagged: true,
    },
    rows: ['mst_1', 'mst_2'].flatMap((parentId, i) => {
      return ['mem_1', 'mem_2', 'mem_10'].map((id, j) => {
        return {
          id,
          parentId,
          tags: BAGS[(i + j) % BAGS.length],
          parentTags: BAGS[(i * 2 + j) % BAGS.length],
        };
      });
    }),
  },
  {
    title: 'an untagged type under one tagged parent',
    list: {
      root: ROOT,
      resourceType: 'memory',
      parent: { type: 'memory_store', id: 'mst_1', tags: { team: 'red' } },
      parentTagged: true,
    },
    rows: ['mem_1', 'mem_2'].map((id) => {
      return { id };
    }),
  },
  {
    title: 'a tagged type under one parent whose bag is unknown',
    list: {
      root: ROOT,
      resourceType: 'memory',
      parent: { type: 'memory_store', id: 'mst_2' },
      rowTagged: true,
      parentTagged: true,
    },
    rows: BAGS.map((tags, i) => {
      return { id: `mem_${i}`, tags };
    }),
  },
  {
    title: 'a flat untagged type',
    list: { root: ROOT, resourceType: 'agent' },
    rows: ['agt_1', 'agt_2', 'fil_1'].map((id) => {
      return { id };
    }),
  },
];

const PATTERNS = [
  ...new Set([
    ...PATTERN_CASES.map(({ pattern }) => {
      return pattern;
    }),
    'srn:project/prj_a/memory_store/mst_1',
    'srn:project/prj_a/memory_store/*/memory/mem_?',
    'srn:project/prj_a/**/mem_1*',
    'srn:project/*/file/fil_1',
    'srn:project/prj_a/path/docs/**',
    'srn:project/prj_a/path/docs/*.md',
    'srn:project/prj_a/path/docs/sub/b%20c.md',
    'srn:project/prj_a/path/%41',
    'srn:project/prj_a/path/a%41/**',
    'srn:project/prj_a/file/fi%41',
    'srn:project/prj_a/fi*/%41',
    'srn:**/path/**/b*',
    'srn:project/**/docs/*.md',
    'srn:*/prj_a/p*/docs',
    'srn:project/prj_?/path',
    'srn:**/**/docs/a.md',
    'srn:organization/grp_g',
    'srn:organization/grp_n',
    'srn:project/prj_b',
    'not a pattern',
  ]),
];

const CONDITIONS: (Condition | undefined)[] = [
  undefined,
  { StringEquals: undefined },
  { StringEquals: { 'iam:ResourceTag/team': 'red' } },
  { StringNotEquals: { 'iam:ResourceTag/team': 'red' } },
  { StringLike: { 'iam:ResourceTag/team': 're*' } },
  { StringLike: { 'iam:ResourceTag/team': '*' } },
  { StringLike: { 'iam:ResourceTag/constructor': '*' } },
  { StringEquals: { 'iam:ResourceType': 'file' } },
  { StringNotEquals: { 'iam:ResourceType': 'file' } },
  { StringEquals: { 'iam:RequestTag/team': 'red' } },
  { StringNotEquals: { 'iam:RequestTag/team': 'red' } },
  { StringEquals: { 'tasks:Transition': 'close' } },
  { StringEquals: { 'iam:ResourceTag/owner': '${iam:ActorId}' } },
  {
    StringEquals: { 'iam:ResourceTag/team': 'red' },
    StringNotEquals: { 'iam:ResourceType': 'agent' },
  },
  // An operator nothing knows, which a caller skipping validation can store.
  Object.fromEntries([['NumericEquals', { 'iam:ResourceTag/team': 're*' }]]),
  Object.fromEntries([['NumericEquals', { 'iam:ResourceTag/team': 'blue' }]]),
  Object.fromEntries([['NumericEquals', { 'iam:ResourceType': 'file' }]]),
];

const OWNERS: PolicyOwner[] = [
  'top',
  ROOT,
  { type: 'project', id: 'prj_b' },
  { type: 'organization', id: 'grp_g' },
  { type: 'organization', id: 'grp_n' },
];

const statement = (
  effect: Statement['effect'],
  resource: string,
  condition?: Condition
): Statement => {
  return { effect, action: ['files:*'], resource: [resource], condition };
};

const allowAll: Statement = { effect: 'Allow', action: ['*'] };

/** Every policy-set shape the compiler must answer the way evaluation does. */
const policySets = (): { title: string; sets: PolicySets }[] => {
  const out: { title: string; sets: PolicySets }[] = [
    { title: 'no set', sets: [] },
    { title: 'an empty set', sets: [[]] },
    {
      title: 'an action nothing names',
      sets: [
        [
          {
            owner: 'top',
            document: { statement: [{ effect: 'Allow', action: ['x:Y'] }] },
          },
        ],
      ],
    },
  ];
  for (const resource of PATTERNS) {
    for (const [c, condition] of CONDITIONS.entries()) {
      out.push(
        {
          title: `Allow ${resource} #${c}`,
          sets: [
            [
              {
                owner: ROOT,
                document: {
                  statement: [statement('Allow', resource, condition)],
                },
              },
            ],
          ],
        },
        {
          title: `Allow * then Deny ${resource} #${c}`,
          sets: [
            [
              {
                owner: 'top',
                document: {
                  statement: [allowAll, statement('Deny', resource, condition)],
                },
              },
            ],
          ],
        }
      );
    }
    for (const owner of OWNERS) {
      out.push({
        title: `Allow ${resource} owned by ${JSON.stringify(owner)}`,
        sets: [
          [{ owner, document: { statement: [statement('Allow', resource)] } }],
        ],
      });
    }
    out.push({
      title: `two sets: ${resource}, then a tag`,
      sets: [
        [
          {
            owner: 'top',
            document: { statement: [statement('Allow', resource)] },
          },
        ],
        [
          {
            owner: 'top',
            document: {
              statement: [statement('Allow', '*', CONDITIONS[2])],
            },
          },
        ],
      ],
    });
  }
  return out;
};

const chainOf = (list: ListedRows, row: FilteredRow): ResourceChain => {
  const steps = [
    list.root,
    ...(list.parent
      ? [{ type: list.parent.type, id: list.parent.id ?? row.parentId }]
      : []),
    { type: list.resourceType, id: row.id },
  ];
  const parentBag =
    list.parent?.id === undefined ? row.parentTags : list.parent.tags;
  return {
    name: iam.names.buildName({ steps }),
    aliases: row.path
      ? [
          iam.names.buildPathAlias({
            rootId: list.root.id,
            segments: row.path.split('/').slice(1),
          }),
        ]
      : [],
    links: list.links ?? [],
    tagBags: [
      ...(list.parentTagged ? [parentBag ?? {}] : []),
      ...(list.rowTagged ? [row.tags ?? {}] : []),
    ],
  };
};

const allowedByEvaluation = (args: {
  sets: PolicySets;
  chain: ResourceChain;
}): boolean => {
  return (
    args.sets.length > 0 &&
    args.sets.every((policies) => {
      return iam.decideOnChain({ policies, chain: args.chain, action: ACTION })
        .allowed;
    })
  );
};

describe.each(SCENARIOS)('$title', ({ list, rows }) => {
  test.each(policySets())('$title', ({ sets }) => {
    const filter = iam.compileRowFilter({
      policies: sets,
      action: ACTION,
      list,
    });
    const disagreements = rows.filter((row) => {
      return (
        matchesRow({ filter, row }) !==
        allowedByEvaluation({ sets, chain: chainOf(list, row) })
      );
    });
    expect({ filter, disagreements }).toEqual({ filter, disagreements: [] });
  });
});
