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
  requestContextFamilies: ['CallerContext'],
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
    title: 'a flat type with tags and system tags',
    list: {
      root: ROOT,
      resourceType: 'task',
      rowTagged: true,
      rowSystemTagged: true,
    },
    rows: ['tsk_1', 'tsk_2'].flatMap((id, i) => {
      return BAGS.map((tags, j) => {
        return {
          id,
          tags,
          systemTags: BAGS[(i + j + 1) % BAGS.length],
        };
      });
    }),
  },
  {
    title: 'a type with system tags only',
    list: { root: ROOT, resourceType: 'task', rowSystemTagged: true },
    rows: BAGS.map((systemTags, i) => {
      return { id: `tsk_${i}`, tags: { team: 'red' }, systemTags };
    }),
  },
  {
    title: 'a system-tagged type across tagged and system-tagged parents',
    list: {
      root: ROOT,
      resourceType: 'task',
      parent: { type: 'workflow' },
      rowSystemTagged: true,
      parentTagged: true,
      parentSystemTagged: true,
    },
    rows: ['wfl_1', 'wfl_2'].flatMap((parentId, i) => {
      return BAGS.map((systemTags, j) => {
        return {
          id: `tsk_${j}`,
          parentId,
          systemTags,
          parentTags: BAGS[(i + j + 2) % BAGS.length],
          parentSystemTags: BAGS[(i * 3 + j) % BAGS.length],
        };
      });
    }),
  },
  {
    title: 'a tagged type under one parent with both bags',
    list: {
      root: ROOT,
      resourceType: 'task',
      parent: {
        type: 'workflow',
        id: 'wfl_1',
        tags: { team: 'blue' },
        systemTags: { team: 'red' },
      },
      rowTagged: true,
      rowSystemTagged: true,
      parentTagged: true,
      parentSystemTagged: true,
    },
    rows: BAGS.map((tags, i) => {
      return {
        id: `tsk_${i}`,
        tags,
        systemTags: BAGS[(i + 3) % BAGS.length],
      };
    }),
  },
  {
    title: 'an untagged type under one parent whose system bag is unknown',
    list: {
      root: ROOT,
      resourceType: 'task',
      parent: { type: 'workflow', id: 'wfl_2' },
      parentSystemTagged: true,
    },
    rows: ['tsk_1', 'tsk_2'].map((id) => {
      return { id };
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
  { StringEquals: { 'iam:SystemTag/team': 'red' } },
  { StringNotEquals: { 'iam:SystemTag/team': 'red' } },
  { StringLike: { 'iam:SystemTag/team': 're*' } },
  { StringLike: { 'iam:SystemTag/team': '*' } },
  { StringEquals: { 'iam:SystemTag/owner': '${iam:ActorId}' } },
  {
    StringEquals: { 'iam:SystemTag/team': 'red' },
    StringNotEquals: { 'iam:ResourceTag/team': 'red' },
  },
  { StringEquals: { 'iam:CallerContext/product': 'devanity' } },
  { StringNotEquals: { 'iam:CallerContext/product': 'devanity' } },
  { StringLike: { 'iam:CallerContext/product': 'dev*' } },
  {
    StringEquals: {
      'iam:CallerContext/product': 'devanity',
      'iam:ResourceTag/team': 'red',
    },
  },
  {
    StringEquals: { 'iam:SystemTag/team': 'red' },
    StringNotEquals: { 'iam:CallerContext/product': 'devanity' },
  },
  {
    StringEquals: {
      'tasks:Transition': 'close',
      'iam:ResourceTag/team': 'red',
    },
  },
  Object.fromEntries([['NumericEquals', { 'iam:SystemTag/team': 'red' }]]),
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

/** The parent's bags as evaluation reads them: the one parent's, or the row's. */
const parentBagsOf = (list: ListedRows, row: FilteredRow) => {
  if (list.parent?.id !== undefined) {
    return {
      parentBag: list.parent.tags,
      parentSystemBag: list.parent.systemTags,
    };
  }
  return { parentBag: row.parentTags, parentSystemBag: row.parentSystemTags };
};

/** The node's bag when the type carries it, else an empty one. */
const bagIf = (
  carried: boolean | undefined,
  bag: Record<string, string> | null | undefined
): Record<string, string> => {
  return carried ? (bag ?? {}) : {};
};

const chainOf = (list: ListedRows, row: FilteredRow): ResourceChain => {
  const steps = [
    list.root,
    ...(list.parent
      ? [{ type: list.parent.type, id: list.parent.id ?? row.parentId }]
      : []),
    { type: list.resourceType, id: row.id },
  ];
  const { parentBag, parentSystemBag } = parentBagsOf(list, row);
  const parentNode = !!list.parentTagged || !!list.parentSystemTagged;
  const rowNode = !!list.rowTagged || !!list.rowSystemTagged;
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
      ...(parentNode ? [bagIf(list.parentTagged, parentBag)] : []),
      ...(rowNode ? [bagIf(list.rowTagged, row.tags)] : []),
    ],
    systemTagBags: [
      ...(parentNode ? [bagIf(list.parentSystemTagged, parentSystemBag)] : []),
      ...(rowNode ? [bagIf(list.rowSystemTagged, row.systemTags)] : []),
    ],
  };
};

const allowedByEvaluation = (args: {
  sets: PolicySets;
  chain: ResourceChain;
  context?: Record<string, string>;
}): boolean => {
  return (
    args.sets.length > 0 &&
    args.sets.every((policies) => {
      return iam.decideOnChain({
        policies,
        chain: args.chain,
        action: ACTION,
        context: args.context,
      }).allowed;
    })
  );
};

/** What a list request may carry; a system tag in it is never read. */
const CONTEXTS: (Record<string, string> | undefined)[] = [
  undefined,
  {},
  { 'iam:CallerContext/product': 'devanity' },
  { 'iam:CallerContext/product': 'other' },
  { 'iam:SystemTag/team': 'red' },
];

describe.each(SCENARIOS)('$title', ({ list, rows }) => {
  test.each(policySets())('$title', ({ sets }) => {
    for (const context of CONTEXTS) {
      const filter = iam.compileRowFilter({
        policies: sets,
        action: ACTION,
        list,
        context,
      });
      const disagreements = rows.filter((row) => {
        return (
          matchesRow({ filter, row }) !==
          allowedByEvaluation({ sets, chain: chainOf(list, row), context })
        );
      });
      expect({ context, filter, disagreements }).toEqual({
        context,
        filter,
        disagreements: [],
      });
    }
  });
});
