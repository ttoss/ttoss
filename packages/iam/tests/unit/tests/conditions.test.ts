import {
  type Condition,
  createConditions,
  hasUnboundVariable,
  ownedBy,
  type PolicyDocument,
  unsuppliedKeyHolds,
} from 'src/index';

const conditions = createConditions({
  namespace: 'iam',
  variables: ['iam:ActorId'],
});

describe('createConditions', () => {
  test.each(['', 'IAM', 'i-am', '1iam'])(
    'refuses namespace %j',
    (namespace) => {
      expect(() => {
        return createConditions({ namespace });
      }).toThrow('must match');
    }
  );

  test('refuses a variable outside the namespace', () => {
    expect(() => {
      return createConditions({ namespace: 'iam', variables: ['acme:User'] });
    }).toThrow("is not in 'iam:'");
  });

  test('names the keys under its namespace', () => {
    const acme = createConditions({ namespace: 'acme' });
    expect(acme.resourceTypeKey).toBe('acme:ResourceType');
    expect(acme.resourceTagKey('team')).toBe('acme:ResourceTag/team');
    expect(acme.requestTagKey('team')).toBe('acme:RequestTag/team');
    expect(acme.variables).toEqual([]);
  });

  test('tells action keys from platform keys', () => {
    expect(conditions.isActionConditionKey('tasks:Transition')).toBe(true);
    expect(conditions.isActionConditionKey('iam:ResourceType')).toBe(false);
    expect(conditions.isPlatformConditionKey('iam:ResourceType')).toBe(true);
    expect(conditions.isPlatformConditionKey('iam:ResourceTag/a')).toBe(true);
    expect(conditions.isPlatformConditionKey('iam:RequestTag/a')).toBe(true);
    expect(conditions.isPlatformConditionKey('iam:ResourceTag/')).toBe(false);
    expect(conditions.isPlatformConditionKey('iam:Other')).toBe(false);
  });
});

describe('system tags and request-context families', () => {
  const withFamilies = createConditions({
    namespace: 'iam',
    requestContextFamilies: ['CallerContext'],
  });

  test('names the system-tag key and accepts it as a platform key', () => {
    expect(withFamilies.systemTagKey('team')).toBe('iam:SystemTag/team');
    expect(withFamilies.isPlatformConditionKey('iam:SystemTag/team')).toBe(
      true
    );
    expect(withFamilies.isPlatformConditionKey('iam:SystemTag/')).toBe(false);
  });

  test('accepts a configured family and refuses any other', () => {
    expect(
      withFamilies.isPlatformConditionKey('iam:CallerContext/product')
    ).toBe(true);
    expect(withFamilies.isPlatformConditionKey('iam:CallerContext/')).toBe(
      false
    );
    expect(withFamilies.isPlatformConditionKey('iam:CallerContext')).toBe(
      false
    );
    expect(withFamilies.isPlatformConditionKey('iam:Other/product')).toBe(
      false
    );
    expect(conditions.isPlatformConditionKey('iam:CallerContext/product')).toBe(
      false
    );
    expect(withFamilies.requestContextKeyPrefixes).toEqual([
      'iam:CallerContext/',
    ]);
  });

  test.each([
    ['callerContext', 'must match'],
    ['Caller/Context', 'must match'],
    ['ResourceTag', 'is reserved'],
    ['RequestTag', 'is reserved'],
    ['SystemTag', 'is reserved'],
    ['ResourceType', 'is reserved'],
  ])('refuses family %j', (family, message) => {
    expect(() => {
      return createConditions({
        namespace: 'iam',
        requestContextFamilies: [family],
      });
    }).toThrow(message);
  });

  describe('a request-context key', () => {
    const key = 'iam:CallerContext/product';

    test.each([
      ['StringEquals', 'devanity', 'devanity', true],
      ['StringEquals', 'devanity', 'other', false],
      ['StringNotEquals', 'devanity', 'other', true],
      ['StringNotEquals', 'devanity', 'devanity', false],
      ['StringLike', 'dev*', 'devanity', true],
      ['StringLike', 'dev*', 'other', false],
    ] as const)(
      '%s %j against %j is %s under either effect',
      (op, expected, actual, holds) => {
        for (const effect of ['Allow', 'Deny'] as const) {
          expect(
            withFamilies.evaluateCondition({
              condition: { [op]: { [key]: expected } },
              context: { [key]: actual },
              effect,
            })
          ).toBe(holds);
        }
      }
    );

    test.each(['StringEquals', 'StringNotEquals', 'StringLike'] as const)(
      'absent under %s: an Allow grants nothing and a Deny applies',
      (op) => {
        const condition = { [op]: { [key]: 'devanity' } };
        expect(
          withFamilies.evaluateCondition({
            condition,
            context: {},
            effect: 'Allow',
          })
        ).toBe(false);
        expect(
          withFamilies.evaluateCondition({
            condition,
            context: {},
            effect: 'Deny',
          })
        ).toBe(true);
      }
    );

    test('absent, it decides only its own clause', () => {
      const condition = {
        StringEquals: { 'iam:ResourceTag/team': 'red' },
        StringNotEquals: { [key]: 'devanity' },
      };
      const evaluate = (effect: 'Allow' | 'Deny', team: string): boolean => {
        return withFamilies.evaluateCondition({
          condition,
          context: { 'iam:ResourceTag/team': team },
          effect,
        });
      };
      expect(evaluate('Deny', 'red')).toBe(true);
      expect(evaluate('Deny', 'blue')).toBe(false);
      expect(evaluate('Allow', 'red')).toBe(false);
      expect(evaluate('Allow', 'blue')).toBe(false);
    });
  });
});

describe('evaluateCondition', () => {
  const context = { 'iam:ResourceTag/team': 'red' };

  test.each([
    [{ StringEquals: { 'iam:ResourceTag/team': 'red' } }, true],
    [{ StringEquals: { 'iam:ResourceTag/team': 'blue' } }, false],
    [{ StringNotEquals: { 'iam:ResourceTag/team': 'blue' } }, true],
    [{ StringNotEquals: { 'iam:ResourceTag/team': 'red' } }, false],
    [{ StringLike: { 'iam:ResourceTag/team': 'r*' } }, true],
    [{ StringLike: { 'iam:ResourceTag/team': 'b?ue' } }, false],
    [{ StringLike: { 'iam:ResourceTag/missing': '*' } }, true],
    [{ StringEquals: { 'iam:ResourceTag/missing': 'red' } }, false],
    [{ StringEquals: undefined }, true],
  ])('%j is %s', (condition, expected) => {
    expect(
      conditions.evaluateCondition({ condition, context, effect: 'Allow' })
    ).toBe(expected);
  });

  test('every key of every operator must hold', () => {
    expect(
      conditions.evaluateCondition({
        condition: {
          StringEquals: { 'iam:ResourceTag/team': 'red' },
          StringNotEquals: { 'iam:ResourceTag/team': 'red' },
        },
        context,
        effect: 'Allow',
      })
    ).toBe(false);
  });

  test('an absent action key grants nothing and denies', () => {
    const condition = { StringEquals: { 'tasks:Transition': 'close' } };
    expect(
      conditions.evaluateCondition({ condition, context, effect: 'Allow' })
    ).toBe(false);
    expect(
      conditions.evaluateCondition({ condition, context, effect: 'Deny' })
    ).toBe(true);
    expect(
      conditions.evaluateCondition({
        condition,
        context: { 'tasks:Transition': 'open' },
        effect: 'Deny',
      })
    ).toBe(false);
  });

  test('an absent action key decides only its own clause', () => {
    const condition = {
      StringEquals: {
        'tasks:Transition': 'close',
        'iam:ResourceTag/team': 'blue',
      },
    };
    expect(
      conditions.evaluateCondition({ condition, context, effect: 'Deny' })
    ).toBe(false);
    expect(
      conditions.evaluateCondition({
        condition: {
          StringEquals: {
            'tasks:Transition': 'close',
            'iam:ResourceTag/team': 'red',
          },
        },
        context,
        effect: 'Deny',
      })
    ).toBe(true);
  });

  test('an operator it does not know grants nothing and denies', () => {
    const condition: Condition = Object.fromEntries([
      ['NumericEquals', { 'iam:ResourceTag/team': 're*' }],
    ]);
    expect(
      conditions.evaluateCondition({ condition, context, effect: 'Allow' })
    ).toBe(false);
    expect(
      conditions.evaluateCondition({ condition, context, effect: 'Deny' })
    ).toBe(true);
  });

  test('an unbound variable grants nothing and denies', () => {
    const condition = {
      StringEquals: { 'iam:ResourceTag/owner': '${iam:ActorId}' },
    };
    expect(
      conditions.evaluateCondition({ condition, context, effect: 'Allow' })
    ).toBe(false);
    expect(
      conditions.evaluateCondition({ condition, context, effect: 'Deny' })
    ).toBe(true);
  });
});

describe('variables', () => {
  const document: PolicyDocument = {
    statement: [
      { effect: 'Allow', action: ['*'] },
      {
        effect: 'Allow',
        action: ['*'],
        condition: {
          StringEquals: { 'iam:ResourceTag/owner': '${iam:ActorId}' },
          StringLike: undefined,
        },
      },
    ],
  };

  test('lists the variables nothing supplies', () => {
    expect(conditions.unknownVariables('${iam:ActorId}-${iam:Other}')).toEqual([
      '${iam:Other}',
    ]);
    expect(hasUnboundVariable('${x}')).toBe(true);
    expect(hasUnboundVariable('x')).toBe(false);
  });

  test('binds a supplied variable', () => {
    const bound = conditions.bindVariables({
      document,
      values: { 'iam:ActorId': 'act_1' },
    });
    expect(bound.statement[0]).toBe(document.statement[0]);
    expect(bound.statement[1].condition).toEqual({
      StringEquals: { 'iam:ResourceTag/owner': 'act_1' },
      StringLike: {},
    });
  });

  test('leaves the document when nothing binds', () => {
    for (const values of [
      { 'iam:ActorId': null },
      { 'iam:ActorId': undefined },
      { 'iam:Other': 'x' },
    ]) {
      expect(conditions.bindVariables({ document, values })).toBe(document);
    }
  });

  test('an unbound value is a Deny that applies and an Allow that grants nothing', () => {
    expect(unsuppliedKeyHolds({ effect: 'Deny' })).toBe(true);
    expect(unsuppliedKeyHolds({ effect: 'Allow' })).toBe(false);
  });
});

describe('namesRequestTag', () => {
  test('finds a request-tag condition on one of the keys', () => {
    const sets = [
      ownedBy({
        owner: 'top',
        documents: [
          { statement: [{ effect: 'Allow', action: ['*'] }] },
          {
            statement: [
              {
                effect: 'Deny',
                action: ['*'],
                condition: { StringEquals: { 'iam:RequestTag/team': 'x' } },
              },
            ],
          },
        ],
      }),
    ];
    expect(conditions.namesRequestTag({ sets, keys: ['team'] })).toBe(true);
    expect(conditions.namesRequestTag({ sets, keys: ['env'] })).toBe(false);
  });
});
