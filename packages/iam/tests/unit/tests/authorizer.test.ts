import {
  type AuthorizationCheck,
  createAuthorizer,
  createIam,
  type LabeledPolicySets,
  ownedBy,
  type PolicyDocument,
  unlabelPolicySets,
} from 'src/index';

const iam = createIam({ prefix: 'srn:', modules: [] });

const allowAll: PolicyDocument = {
  statement: [{ effect: 'Allow', action: ['*'] }],
};

const denyDelete: PolicyDocument = {
  statement: [
    {
      effect: 'Deny',
      action: ['tasks:DeleteTask'],
      resource: ['srn:project/p/task/locked'],
      denial: { code: 'LOCKED', message: 'Locked.' },
    },
  ],
};

const groups: LabeledPolicySets<string> = [
  {
    principal: 'user',
    sets: [
      ownedBy({ owner: { type: 'project', id: 'p' }, documents: [allowAll] }),
    ],
  },
  {
    principal: 'key',
    sets: [ownedBy({ owner: 'top', documents: [allowAll, denyDelete] })],
  },
];

describe('createAuthorizer', () => {
  type Check = AuthorizationCheck & { projectId: string };

  const authorizer = createAuthorizer<string, Check>({
    evaluator: iam.evaluator,
    getSets: async () => {
      return groups;
    },
    loadLinks: async ({ name }) => {
      return name.startsWith('srn:project/q/')
        ? [{ ancestor: 'srn:project/p', actions: ['tasks:GetTask'] }]
        : [];
    },
    defaultResource: (check) => {
      return `srn:project/${check.projectId}`;
    },
  });

  test('allows what every group allows', async () => {
    expect(
      await authorizer.isAllowed({
        projectId: 'p',
        action: 'tasks:GetTask',
        resource: 'srn:project/p/task/t1',
      })
    ).toBe(true);
  });

  test('decides a check naming no resource on its default', async () => {
    expect(
      await authorizer.isAllowed({ projectId: 'p', action: 'tasks:ListTasks' })
    ).toBe(true);
    expect(
      await authorizer.isAllowed({ projectId: 'z', action: 'tasks:ListTasks' })
    ).toBe(false);
    expect(
      authorizer.refusedBy({ action: 'tasks:ListTasks', resource: null })
    ).toEqual({ principal: 'user', denial: null });
  });

  test('reaches through a live link only for its actions', async () => {
    const resource = 'srn:project/q/task/t1';
    expect(
      await authorizer.isAllowed({
        projectId: 'q',
        action: 'tasks:GetTask',
        resource,
      })
    ).toBe(true);
    expect(
      await authorizer.isAllowed({
        projectId: 'q',
        action: 'tasks:UpdateTask',
        resource,
      })
    ).toBe(false);
  });

  test('records the group and denial that refused a check', async () => {
    const resource = 'srn:project/p/task/locked';
    expect(
      await authorizer.isAllowed({
        projectId: 'p',
        action: 'tasks:DeleteTask',
        resource,
        resources: ['srn:project/p/path/locked'],
      })
    ).toBe(false);
    const refusal = {
      principal: 'key',
      denial: { code: 'LOCKED', message: 'Locked.' },
    };
    expect(
      authorizer.refusedBy({ action: 'tasks:DeleteTask', resource })
    ).toEqual(refusal);
    expect(
      authorizer.refusedBy({
        action: 'tasks:DeleteTask',
        resource: 'srn:project/p/path/locked',
      })
    ).toEqual(refusal);
    expect(
      authorizer.refusedBy({
        action: 'tasks:DeleteTask',
        resource: 'srn:other',
      })
    ).toEqual(refusal);
    expect(
      authorizer.refusedBy({ action: 'tasks:Other', resource: null })
    ).toBeUndefined();
  });

  test('refuses a check naming nothing when there is no default', async () => {
    const bare = createAuthorizer<string>({
      evaluator: iam.evaluator,
      getSets: async () => {
        return groups;
      },
    });
    expect(await bare.isAllowed({ action: 'tasks:GetTask' })).toBe(false);
    expect(
      await bare.isAllowed({
        action: 'tasks:GetTask',
        resource: 'srn:project/p',
      })
    ).toBe(true);
  });

  test('a group holding no set allows nothing', async () => {
    const empty = createAuthorizer<string>({
      evaluator: iam.evaluator,
      getSets: async () => {
        return [{ principal: 'nobody', sets: [] }];
      },
    });
    expect(
      await empty.isAllowed({
        action: 'tasks:GetTask',
        resource: 'srn:project/p',
      })
    ).toBe(false);
  });
});

describe('createAuthorizer system tags', () => {
  const onSystemTag = (effect: 'Allow' | 'Deny'): LabeledPolicySets<string> => {
    return [
      {
        principal: 'user',
        sets: [
          ownedBy({
            owner: 'top',
            documents: [
              effect === 'Allow'
                ? {
                    statement: [
                      {
                        effect: 'Allow',
                        action: ['*'],
                        condition: {
                          StringEquals: { 'iam:SystemTag/product': 'devanity' },
                        },
                      },
                    ],
                  }
                : {
                    statement: [
                      { effect: 'Allow', action: ['*'] },
                      {
                        effect: 'Deny',
                        action: ['*'],
                        condition: {
                          StringEquals: { 'iam:SystemTag/product': 'devanity' },
                        },
                        denial: { code: 'SYSTEM', message: 'System.' },
                      },
                    ],
                  },
            ],
          }),
        ],
      },
    ];
  };

  const authorizerOn = (effect: 'Allow' | 'Deny') => {
    return createAuthorizer<string>({
      evaluator: iam.evaluator,
      getSets: async () => {
        return onSystemTag(effect);
      },
    });
  };

  const resource = 'srn:project/p/task/t1';

  test('an Allow reads the check system tags', async () => {
    const authorizer = authorizerOn('Allow');
    expect(
      await authorizer.isAllowed({
        action: 'tasks:GetTask',
        resource,
        systemTagBags: [{ product: 'devanity' }],
      })
    ).toBe(true);
    expect(
      await authorizer.isAllowed({
        action: 'tasks:GetTask',
        resource,
        tagBags: [{ team: 'red' }],
        systemTagBags: [{ product: 'other' }],
      })
    ).toBe(false);
    expect(
      await authorizer.isAllowed({ action: 'tasks:GetTask', resource })
    ).toBe(false);
  });

  test('a Deny reads the check system tags and records its denial', async () => {
    const authorizer = authorizerOn('Deny');
    expect(
      await authorizer.isAllowed({
        action: 'tasks:UpdateTask',
        resource,
        tagBags: [{}, { team: 'red' }],
        systemTagBags: [{ product: 'devanity' }, {}],
      })
    ).toBe(false);
    expect(
      authorizer.refusedBy({ action: 'tasks:UpdateTask', resource })
    ).toEqual({
      principal: 'user',
      denial: { code: 'SYSTEM', message: 'System.' },
    });
    expect(
      await authorizer.isAllowed({ action: 'tasks:GetTask', resource })
    ).toBe(true);
  });

  test('a system-tag list that does not pair with the tag bags is refused', async () => {
    expect(
      await authorizerOn('Deny').isAllowed({
        action: 'tasks:GetTask',
        resource,
        tagBags: [{}],
        systemTagBags: [{}, {}],
      })
    ).toBe(false);
  });
});

describe('policyGroupsAllow', () => {
  test('answers without recording', () => {
    const chain = { name: 'srn:project/p/task/locked', links: [], tagBags: [] };
    expect(
      iam.policyGroupsAllow({ groups, chain, action: 'tasks:GetTask' })
    ).toBe(true);
    expect(
      iam.policyGroupsAllow({ groups, chain, action: 'tasks:DeleteTask' })
    ).toBe(false);
    expect(
      iam.policyGroupsAllow({ groups, chain: null, action: 'tasks:GetTask' })
    ).toBe(false);
  });

  test('unlabels the sets', () => {
    expect(unlabelPolicySets(groups)).toHaveLength(2);
  });
});
