import {
  createIam,
  type OwnedPolicy,
  type PolicyDocument,
  type PolicyOwner,
  type ResourceChain,
} from 'src/index';

import { PATTERN_CASES } from '../fixtures/patternCases';

const iam = createIam({
  prefix: 'srn:',
  pathAliasRootType: 'project',
  modules: [],
});

const TOP: PolicyOwner = 'top';
const PROJECT_A: PolicyOwner = { type: 'project', id: 'prj_a' };
const GROUP_G: PolicyOwner = { type: 'organization', id: 'grp_g' };

const allow = (action: string[], resource?: string[]): PolicyDocument => {
  return { statement: [{ effect: 'Allow', action, resource }] };
};

const deny = (action: string[], resource?: string[]): PolicyDocument => {
  return { statement: [{ effect: 'Deny', action, resource }] };
};

const chain = (
  name: string,
  extra: Partial<ResourceChain> = {}
): ResourceChain => {
  return { name, links: [], tagBags: [], ...extra };
};

const allowed = (args: {
  policies: OwnedPolicy[];
  chain: ResourceChain;
  action: string;
  context?: Record<string, string>;
}): boolean => {
  return iam.decideOnChain(args).allowed;
};

const GROUP_LINK = { ancestor: 'srn:organization/grp_g' };
const SHARE_LINK = {
  ancestor: 'srn:project/prj_a',
  actions: ['tools:CallTool', 'tools:GetTool'],
};
const SHARED_TOOL = 'srn:project/prj_b/tool/tol_1';

describe('decideOnChain', () => {
  test.each(PATTERN_CASES)(
    'agrees with the pattern table: $pattern on $name',
    ({ pattern, name, matches }) => {
      const parsed = iam.names.parseName(name);
      if (!parsed.ok) return;
      const policies = [{ owner: TOP, document: allow(['*'], [pattern]) }];
      const named = chain(
        name,
        parsed.value.kind === 'alias' ? { resourceType: 'file' } : {}
      );
      expect(allowed({ policies, chain: named, action: 'x:Y' })).toBe(matches);
    }
  );

  test('a project key on its project reads every resource of it', () => {
    const policies = [
      { owner: PROJECT_A, document: allow(['*'], ['srn:project/prj_a']) },
    ];
    for (const name of [
      'srn:project/prj_a/agent/agt_1',
      'srn:project/prj_a/memory_store/mst_1/memory/mem_1',
      'srn:project/prj_a/workflow/wfl_1/task/tsk_1',
    ]) {
      expect(allowed({ policies, chain: chain(name), action: 'm:Get' })).toBe(
        true
      );
    }
  });

  test("an omitted resource in an Allow means the owner's reach", () => {
    const policies = [{ owner: PROJECT_A, document: allow(['*']) }];
    expect(
      allowed({
        policies,
        chain: chain('srn:project/prj_a/agent/a'),
        action: 'a:B',
      })
    ).toBe(true);
    expect(
      allowed({
        policies,
        chain: chain('srn:project/prj_b/agent/a'),
        action: 'a:B',
      })
    ).toBe(false);
  });

  describe('a price book', () => {
    const ownPrice = 'srn:project/prj_a/price_book/default/price/prc_1';
    const otherBookPrice = 'srn:project/prj_b/price_book/default/price/prc_2';
    const globalPrice = 'srn:price_book/default/price/prc_3';
    const providerPrice = 'srn:project/prj_a/ai_provider/aip_1/price/prc_4';

    test("reaches its prices by ancestry, not another book's", () => {
      const policies = [
        {
          owner: PROJECT_A,
          document: allow(
            ['projects:ManageProjectPrices'],
            ['srn:project/prj_a/price_book/default']
          ),
        },
      ];
      const decide = (name: string) => {
        return allowed({
          policies,
          chain: chain(name),
          action: 'projects:ManageProjectPrices',
        });
      };
      expect(decide('srn:project/prj_a/price_book/default')).toBe(true);
      expect(decide(ownPrice)).toBe(true);
      expect(decide(otherBookPrice)).toBe(false);
      expect(decide(globalPrice)).toBe(false);
      expect(decide(providerPrice)).toBe(false);
    });

    test('the global book reaches the global prices only', () => {
      const policies = [
        {
          owner: TOP,
          document: allow(
            ['usage:ManagePriceBook'],
            ['srn:price_book/default']
          ),
        },
      ];
      const decide = (name: string) => {
        return allowed({
          policies,
          chain: chain(name),
          action: 'usage:ManagePriceBook',
        });
      };
      expect(decide(globalPrice)).toBe(true);
      expect(decide(ownPrice)).toBe(false);
    });

    test('a project policy reaches its own book and no other', () => {
      const policies = [
        {
          owner: PROJECT_A,
          document: allow(['projects:*'], ['srn:project/prj_a']),
        },
      ];
      const decide = (name: string) => {
        return allowed({
          policies,
          chain: chain(name),
          action: 'projects:GetProjectPrices',
        });
      };
      expect(decide('srn:project/prj_a/price_book/default')).toBe(true);
      expect(decide('srn:project/prj_b/price_book/default')).toBe(false);
      expect(decide('srn:price_book/default')).toBe(false);
    });

    test('a Deny on a book denies its prices', () => {
      const policies = [
        { owner: PROJECT_A, document: allow(['*']) },
        {
          owner: PROJECT_A,
          document: deny(['*'], ['srn:project/prj_a/price_book/default']),
        },
      ];
      expect(allowed({ policies, chain: chain(ownPrice), action: 'x:Y' })).toBe(
        false
      );
      expect(
        allowed({ policies, chain: chain(providerPrice), action: 'x:Y' })
      ).toBe(true);
    });
  });

  describe('an organization policy', () => {
    const policies = [
      {
        owner: GROUP_G,
        document: allow(['agents:*'], ['srn:project/*/agent/*']),
      },
    ];

    test("reaches the agents of the organization's current projects", () => {
      const name = 'srn:project/prj_a/agent/agt_1';
      expect(
        allowed({
          policies,
          chain: chain(name, { links: [GROUP_LINK] }),
          action: 'agents:GetAgent',
        })
      ).toBe(true);
    });

    test('stops when the project leaves the organization', () => {
      const name = 'srn:project/prj_a/agent/agt_1';
      expect(
        allowed({ policies, chain: chain(name), action: 'agents:GetAgent' })
      ).toBe(false);
    });

    test('reaches what sits under the organization itself', () => {
      const own = [{ owner: GROUP_G, document: allow(['*']) }];
      expect(
        allowed({
          policies: own,
          chain: chain('srn:organization/grp_g/billing'),
          action: 'b:Get',
        })
      ).toBe(true);
      expect(
        allowed({
          policies: own,
          chain: chain('srn:organization/grp_h/billing'),
          action: 'b:Get',
        })
      ).toBe(false);
    });
  });

  describe('a shared resource', () => {
    test("a project Allow on another project's tool is refused without a share", () => {
      const policies = [
        { owner: PROJECT_A, document: allow(['tools:*'], [SHARED_TOOL]) },
      ];
      expect(
        allowed({
          policies,
          chain: chain(SHARED_TOOL),
          action: 'tools:CallTool',
        })
      ).toBe(false);
    });

    test("an accepted share grants only its type's link actions", () => {
      const policies = [{ owner: PROJECT_A, document: allow(['tools:*']) }];
      const shared = chain(SHARED_TOOL, { links: [SHARE_LINK] });
      expect(
        allowed({ policies, chain: shared, action: 'tools:CallTool' })
      ).toBe(true);
      expect(
        allowed({ policies, chain: shared, action: 'tools:GetTool' })
      ).toBe(true);
      expect(
        allowed({ policies, chain: shared, action: 'tools:UpdateTool' })
      ).toBe(false);
    });

    test("an Allow naming the publisher's name acts through the share", () => {
      const policies = [
        {
          owner: PROJECT_A,
          document: allow(['tools:CallTool'], [SHARED_TOOL]),
        },
      ];
      const shared = chain(SHARED_TOOL, { links: [SHARE_LINK] });
      expect(
        allowed({ policies, chain: shared, action: 'tools:CallTool' })
      ).toBe(true);
    });

    test("a project Deny naming the publisher's name denies its use", () => {
      const policies = [
        { owner: PROJECT_A, document: allow(['tools:*']) },
        { owner: PROJECT_A, document: deny(['tools:CallTool'], [SHARED_TOOL]) },
      ];
      const shared = chain(SHARED_TOOL, { links: [SHARE_LINK] });
      expect(
        allowed({ policies, chain: shared, action: 'tools:CallTool' })
      ).toBe(false);
    });

    test("the publisher's own policies still reach it", () => {
      const policies = [
        {
          owner: { type: 'project', id: 'prj_b' },
          document: allow(['*']),
        },
      ];
      const shared = chain(SHARED_TOOL, { links: [SHARE_LINK] });
      expect(
        allowed({ policies, chain: shared, action: 'tools:UpdateTool' })
      ).toBe(true);
    });
  });

  test('a Deny applies wherever it matches, its denial deciding', () => {
    const denial = { code: 'HELD', message: 'held' };
    const decision = iam.decideOnChain({
      policies: [
        { owner: TOP, document: allow(['*']) },
        {
          owner: PROJECT_A,
          document: {
            statement: [
              {
                effect: 'Deny',
                action: ['*'],
                resource: ['srn:project/prj_z'],
                denial,
              },
            ],
          },
        },
      ],
      chain: chain('srn:project/prj_z/agent/agt_1'),
      action: 'agents:GetAgent',
    });
    expect(decision).toEqual({ allowed: false, denial });
  });

  test.each(['srn:project/prj_z/**', 'srn:project/prj_z/Agent'])(
    'a Deny naming a malformed pattern %s denies',
    (pattern) => {
      const policies = [
        { owner: TOP, document: allow(['*']) },
        { owner: PROJECT_A, document: deny(['agents:DeleteAgent'], [pattern]) },
      ];
      expect(
        allowed({
          policies,
          chain: chain('srn:project/prj_z/agent/a'),
          action: 'agents:DeleteAgent',
        })
      ).toBe(false);
    }
  );

  test('a resource-less Deny denies everything', () => {
    const policies = [
      { owner: TOP, document: allow(['*']) },
      { owner: PROJECT_A, document: deny(['agents:DeleteAgent']) },
    ];
    expect(
      allowed({
        policies,
        chain: chain('srn:project/prj_z/agent/a'),
        action: 'agents:DeleteAgent',
      })
    ).toBe(false);
  });

  describe('tags', () => {
    const tagDeny: PolicyDocument = {
      statement: [
        { effect: 'Allow', action: ['*'] },
        {
          effect: 'Deny',
          action: ['*'],
          condition: { StringEquals: { 'iam:ResourceTag/secret': 'yes' } },
        },
      ],
    };
    const policies = [{ owner: PROJECT_A, document: tagDeny }];
    const memory = 'srn:project/prj_a/memory_store/mst_1/memory/mem_1';

    test('a tag Deny on a memory store hides its memories', () => {
      const tagged = chain(memory, { tagBags: [{ secret: 'yes' }, {}] });
      expect(
        allowed({ policies, chain: tagged, action: 'memories:GetMemory' })
      ).toBe(false);
    });

    test('every tagged node evaluates with its own bag', () => {
      const tagged = chain(memory, { tagBags: [{ secret: 'no' }, {}] });
      expect(
        allowed({ policies, chain: tagged, action: 'memories:GetMemory' })
      ).toBe(true);
    });

    test("iam:ResourceType is the leaf's type", () => {
      const typed = [
        {
          owner: PROJECT_A,
          document: {
            statement: [
              {
                effect: 'Allow' as const,
                action: ['*'],
                condition: { StringEquals: { 'iam:ResourceType': 'memory' } },
              },
            ],
          },
        },
      ];
      const tagged = chain(memory, { tagBags: [{}, {}] });
      expect(allowed({ policies: typed, chain: tagged, action: 'm:G' })).toBe(
        true
      );
      expect(
        allowed({
          policies: typed,
          chain: chain('srn:project/prj_a/memory_store/mst_1'),
          action: 'm:G',
        })
      ).toBe(false);
    });
  });

  describe('iam:ResourceType on a path pattern', () => {
    const DOCUMENTS_UNDER_REPORTS = [
      {
        owner: TOP,
        document: {
          statement: [
            {
              effect: 'Allow' as const,
              action: ['*'],
              resource: ['srn:project/prj_a/path/reports/**/*.pdf'],
              condition: { StringEquals: { 'iam:ResourceType': 'document' } },
            },
          ],
        },
      },
    ];
    const ALIAS = 'srn:project/prj_a/path/reports/q1.pdf';
    const decide = (named: ResourceChain): boolean => {
      return allowed({
        policies: DOCUMENTS_UNDER_REPORTS,
        chain: named,
        action: 'x:Y',
      });
    };

    test('reaches a document at the path and not a file', () => {
      expect(
        decide(chain('srn:project/prj_a/document/doc_1', { aliases: [ALIAS] }))
      ).toBe(true);
      expect(
        decide(chain('srn:project/prj_a/file/fil_1', { aliases: [ALIAS] }))
      ).toBe(false);
    });

    test('a write named by its path alone is decided on the type it states', () => {
      expect(decide(chain(ALIAS, { resourceType: 'document' }))).toBe(true);
      expect(decide(chain(ALIAS, { resourceType: 'file' }))).toBe(false);
    });

    test('a chain named by a path alone with no type is refused', () => {
      const everything = [{ owner: TOP, document: allow(['*']) }];
      expect(
        allowed({ policies: everything, chain: chain(ALIAS), action: 'x:Y' })
      ).toBe(false);
    });
  });

  test('a name that does not parse is refused', () => {
    const policies = [{ owner: TOP, document: allow(['*']) }];
    expect(allowed({ policies, chain: chain('srn:a b'), action: 'x:Y' })).toBe(
      false
    );
  });
});

describe('system tags', () => {
  const NAME = 'srn:project/prj_a/workflow/wfl_1/task/tsk_1';
  const onSystemTag = (
    effect: 'Allow' | 'Deny',
    op: 'StringEquals' | 'StringNotEquals' | 'StringLike' = 'StringEquals'
  ): OwnedPolicy[] => {
    return [
      ...(effect === 'Deny' ? [{ owner: TOP, document: allow(['*']) }] : []),
      {
        owner: TOP,
        document: {
          statement: [
            {
              effect,
              action: ['*'],
              condition: { [op]: { 'iam:SystemTag/product': 'devanity' } },
            },
          ],
        },
      },
    ];
  };

  test('are read from the system-tag bags', () => {
    const tagged = chain(NAME, {
      tagBags: [{}],
      systemTagBags: [{ product: 'devanity' }],
    });
    expect(
      allowed({ policies: onSystemTag('Allow'), chain: tagged, action: 'x:Y' })
    ).toBe(true);
    expect(
      allowed({ policies: onSystemTag('Deny'), chain: tagged, action: 'x:Y' })
    ).toBe(false);
  });

  test('a same-named key in the tags never satisfies a system-tag condition', () => {
    const tagged = chain(NAME, {
      tagBags: [{ product: 'devanity' }],
      systemTagBags: [{}],
    });
    expect(
      allowed({ policies: onSystemTag('Allow'), chain: tagged, action: 'x:Y' })
    ).toBe(false);
    expect(
      allowed({ policies: onSystemTag('Deny'), chain: tagged, action: 'x:Y' })
    ).toBe(true);
    expect(
      allowed({
        policies: onSystemTag('Allow'),
        chain: chain(NAME, { tagBags: [{ product: 'devanity' }] }),
        action: 'x:Y',
      })
    ).toBe(false);
  });

  test('a system tag never satisfies a resource-tag condition', () => {
    const policies: OwnedPolicy[] = [
      {
        owner: TOP,
        document: {
          statement: [
            {
              effect: 'Allow',
              action: ['*'],
              condition: {
                StringEquals: { 'iam:ResourceTag/product': 'devanity' },
              },
            },
          ],
        },
      },
    ];
    expect(
      allowed({
        policies,
        chain: chain(NAME, {
          tagBags: [{}],
          systemTagBags: [{ product: 'devanity' }],
        }),
        action: 'x:Y',
      })
    ).toBe(false);
  });

  test('the check context cannot supply a system tag', () => {
    const context = { 'iam:SystemTag/product': 'devanity' };
    expect(
      allowed({
        policies: onSystemTag('Allow'),
        chain: chain(NAME),
        action: 'x:Y',
        context,
      })
    ).toBe(false);
    expect(
      allowed({
        policies: onSystemTag('Deny', 'StringNotEquals'),
        chain: chain(NAME),
        action: 'x:Y',
        context,
      })
    ).toBe(false);
  });

  test('every tagged node must allow', () => {
    const twoNodes = chain(NAME, {
      tagBags: [{}, {}],
      systemTagBags: [{ product: 'devanity' }, {}],
    });
    expect(
      allowed({
        policies: onSystemTag('Allow'),
        chain: twoNodes,
        action: 'x:Y',
      })
    ).toBe(false);
    expect(
      allowed({ policies: onSystemTag('Deny'), chain: twoNodes, action: 'x:Y' })
    ).toBe(false);
  });

  test('system-tag bags that do not pair with the tag bags are refused', () => {
    const policies = [{ owner: TOP, document: allow(['*']) }];
    for (const extra of [
      { tagBags: [{}], systemTagBags: [] },
      { tagBags: [], systemTagBags: [{ product: 'devanity' }] },
      { tagBags: [{}], systemTagBags: [{}, {}] },
    ]) {
      expect(
        allowed({ policies, chain: chain(NAME, extra), action: 'x:Y' })
      ).toBe(false);
    }
  });
});

describe('request-context keys', () => {
  const withFamilies = createIam({
    prefix: 'srn:',
    requestContextFamilies: ['CallerContext'],
    modules: [],
  });
  const NAME = 'srn:project/prj_a/task/tsk_1';
  const policies = (effect: 'Allow' | 'Deny'): OwnedPolicy[] => {
    return [
      ...(effect === 'Deny' ? [{ owner: TOP, document: allow(['*']) }] : []),
      {
        owner: TOP,
        document: {
          statement: [
            {
              effect,
              action: ['*'],
              condition: {
                StringEquals: { 'iam:CallerContext/product': 'devanity' },
              },
            },
          ],
        },
      },
    ];
  };
  const decide = (
    effect: 'Allow' | 'Deny',
    context?: Record<string, string>
  ): boolean => {
    return withFamilies.decideOnChain({
      policies: policies(effect),
      chain: chain(NAME),
      action: 'x:Y',
      context,
    }).allowed;
  };

  test('are read from the check context', () => {
    const devanity = { 'iam:CallerContext/product': 'devanity' };
    const other = { 'iam:CallerContext/product': 'other' };
    expect(decide('Allow', devanity)).toBe(true);
    expect(decide('Allow', other)).toBe(false);
    expect(decide('Deny', devanity)).toBe(false);
    expect(decide('Deny', other)).toBe(true);
  });

  test('absent, an Allow grants nothing and a Deny applies', () => {
    expect(decide('Allow')).toBe(false);
    expect(decide('Deny')).toBe(false);
    expect(decide('Deny', {})).toBe(false);
  });

  describe('absent beside a system-tag clause', () => {
    const exempting: OwnedPolicy[] = [
      { owner: TOP, document: allow(['*']) },
      {
        owner: TOP,
        document: {
          statement: [
            {
              effect: 'Deny',
              action: ['*'],
              condition: {
                StringEquals: { 'iam:SystemTag/product': 'devanity' },
                StringNotEquals: { 'iam:CallerContext/product': 'devanity' },
              },
            },
          ],
        },
      },
    ];
    const on = (product?: string): ResourceChain => {
      return chain(NAME, {
        tagBags: [{}],
        systemTagBags: [product ? { product } : {}],
      });
    };
    const decideOn = (
      target: ResourceChain,
      context?: Record<string, string>
    ): boolean => {
      return withFamilies.decideOnChain({
        policies: exempting,
        chain: target,
        action: 'x:Y',
        context,
      }).allowed;
    };

    test('a Deny whose other clause fails does not apply', () => {
      expect(decideOn(on())).toBe(true);
      expect(decideOn(on('experts'))).toBe(true);
    });

    test('a Deny whose other clause holds applies', () => {
      expect(decideOn(on('devanity'))).toBe(false);
      expect(
        decideOn(on('devanity'), { 'iam:CallerContext/product': 'other' })
      ).toBe(false);
    });

    test('the context it names exempts', () => {
      expect(
        decideOn(on('devanity'), { 'iam:CallerContext/product': 'devanity' })
      ).toBe(true);
    });
  });
});
