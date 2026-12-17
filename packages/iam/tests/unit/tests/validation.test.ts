import {
  carriesDenial,
  type CatalogModule,
  createConditions,
  createIam,
  createPermissionCatalog,
  createPolicyValidator,
  createResourceNames,
} from 'src/index';

const iam = createIam({
  prefix: 'srn:',
  pathAliasRootType: 'project',
  variables: ['iam:ActorId'],
  resourceTypes: ['project', 'task', 'agent'],
  denialCodes: ['TASK_HELD'],
  modules: [
    {
      module: 'tasks',
      actions: [
        { action: 'tasks:GetTask' },
        { action: 'tasks:TransitionTask', conditionKeys: ['tasks:Transition'] },
      ],
    },
  ],
});

const validate = (statement: unknown) => {
  return iam.validatePolicyDocument({ statement: [statement] });
};

const errorsOf = (statement: unknown): string[] => {
  const result = validate(statement);
  return result.valid ? [] : result.errors;
};

describe('validatePolicyDocument', () => {
  test('accepts a well-formed document and returns it typed', () => {
    const document = {
      statement: [
        {
          effect: 'Allow',
          action: ['tasks:*'],
          resource: ['srn:project/p/task/*'],
          condition: {
            StringEquals: { 'iam:ResourceTag/owner': '${iam:ActorId}' },
          },
        },
        {
          effect: 'Deny',
          action: ['tasks:TransitionTask'],
          condition: { StringEquals: { 'tasks:Transition': 'close' } },
          denial: {
            code: 'TASK_HELD',
            message: 'Held.',
            meta: { held_by: 'x' },
          },
        },
      ],
    };
    expect(iam.validatePolicyDocument(document)).toEqual({
      valid: true,
      errors: [],
      document,
    });
  });

  test.each([
    [null, 'must be an object'],
    [[], 'must be an object'],
    [{}, 'must have a "statement" array'],
    [{ statement: [], version: '1' }, 'unknown key "version"'],
  ])('refuses the document %j', (doc, message) => {
    const result = iam.validatePolicyDocument(doc);
    expect(result.valid).toBe(false);
    expect(result.valid ? [] : result.errors).toEqual([
      expect.stringContaining(message),
    ]);
  });

  test.each([
    ['a non-object statement', 'x', 'statement[0]: must be an object'],
    [
      'a bad effect',
      { effect: 'Maybe', action: ['*'] },
      'effect: must be one of Allow, Deny',
    ],
    ['no action', { effect: 'Allow', action: [] }, 'must be a non-empty array'],
    [
      'a malformed action',
      { effect: 'Allow', action: ['tasks'] },
      'must be *, module:*, or module:Operation',
    ],
    [
      'an unknown action',
      { effect: 'Deny', action: ['tasks:DeleteTask'] },
      'is not a known action',
    ],
    [
      'an unknown module wildcard',
      { effect: 'Deny', action: ['agents:*'] },
      'is not a known action',
    ],
    [
      'an empty resource list',
      { effect: 'Allow', action: ['*'], resource: [] },
      'must be a non-empty array when present',
    ],
    [
      'a malformed pattern',
      { effect: 'Allow', action: ['*'], resource: ['project/p'] },
      'must be * or srn:<type>/<id>',
    ],
    [
      'a path segment that names no path',
      { effect: 'Deny', action: ['*'], resource: ['srn:project/p/path/%41'] },
      "spells '%41'",
    ],
    [
      'an unknown type',
      { effect: 'Deny', action: ['*'], resource: ['srn:project/p/memory/*'] },
      "names type 'memory'",
    ],
    [
      'a non-object condition',
      { effect: 'Allow', action: ['*'], condition: [] },
      'condition: must be an object',
    ],
    [
      'an unknown operator',
      { effect: 'Allow', action: ['*'], condition: { NumericEquals: {} } },
      'is not a valid operator',
    ],
    [
      'a non-object block',
      { effect: 'Allow', action: ['*'], condition: { StringEquals: 'x' } },
      'condition.StringEquals: must be an object',
    ],
    [
      'an unknown key',
      {
        effect: 'Deny',
        action: ['*'],
        condition: { StringEquals: { 'iam:Owner': 'x' } },
      },
      'is not a condition key',
    ],
    [
      'an undeclared action key',
      {
        effect: 'Deny',
        action: ['*'],
        condition: { StringEquals: { 'agents:Mode': 'x' } },
      },
      'is not a condition key',
    ],
    [
      'a non-string value',
      {
        effect: 'Deny',
        action: ['*'],
        condition: { StringEquals: { 'iam:ResourceType': 1 } },
      },
      'must be a string',
    ],
    [
      'an unknown variable',
      {
        effect: 'Allow',
        action: ['*'],
        condition: { StringEquals: { 'iam:ResourceType': '${iam:Other}' } },
      },
      'is not a policy variable',
    ],
    [
      'an action key on an action that does not supply it',
      {
        effect: 'Deny',
        action: ['tasks:*'],
        condition: { StringEquals: { 'tasks:Transition': 'close' } },
      },
      'is supplied only by the actions declaring it',
    ],
    [
      'a denial on an Allow',
      {
        effect: 'Allow',
        action: ['*'],
        denial: { code: 'TASK_HELD', message: 'm' },
      },
      'only a Deny statement carries a denial',
    ],
    [
      'a non-object denial',
      { effect: 'Deny', action: ['*'], denial: 'no' },
      'denial: must be an object',
    ],
    [
      'an unknown denial key',
      {
        effect: 'Deny',
        action: ['*'],
        denial: { code: 'TASK_HELD', message: 'm', hint: 'h' },
      },
      'unknown key "hint"',
    ],
    [
      'a missing code',
      { effect: 'Deny', action: ['*'], denial: { message: 'm' } },
      'code: must be a non-empty string',
    ],
    [
      'an undeclared code',
      {
        effect: 'Deny',
        action: ['*'],
        denial: { code: 'OTHER', message: 'm' },
      },
      'is not a declared denial code',
    ],
    [
      'a blank message',
      {
        effect: 'Deny',
        action: ['*'],
        denial: { code: 'TASK_HELD', message: ' ' },
      },
      'message: must be a non-empty string',
    ],
    [
      'a non-object meta',
      {
        effect: 'Deny',
        action: ['*'],
        denial: { code: 'TASK_HELD', message: 'm', meta: [] },
      },
      'meta: must be an object',
    ],
    [
      'a reserved meta key',
      {
        effect: 'Deny',
        action: ['*'],
        denial: { code: 'TASK_HELD', message: 'm', meta: { action: 'x' } },
      },
      'key "action" must be snake_case',
    ],
  ])('refuses %s', (_, statement, message) => {
    expect(errorsOf(statement)).toEqual(
      expect.arrayContaining([expect.stringContaining(message)])
    );
  });

  test('names the Allow form a caller gives', () => {
    const result = iam.validatePolicyDocument(
      {
        statement: [{ effect: 'Allow', action: ['*'], resource: ['x'] }],
      },
      { allowResourceForm: 'srn:project/<id>/...' }
    );
    expect(result.valid ? [] : result.errors).toEqual([
      expect.stringContaining('must be srn:project/<id>/...'),
    ]);
  });

  test('skips non-string actions when checking action keys', () => {
    expect(
      errorsOf({
        effect: 'Deny',
        action: [1],
        condition: { StringEquals: { 'tasks:Transition': 'x' } },
      })
    ).toEqual([expect.stringContaining('"1" is invalid')]);
  });

  test('reads resource types from a lookup at each validation', () => {
    const registered = new Set(['project']);
    const live = createIam({
      prefix: 'srn:',
      modules: [],
      resourceTypes: (type) => {
        return registered.has(type);
      },
    });
    const document = {
      statement: [
        { effect: 'Deny', action: ['*'], resource: ['srn:project/p/widget/*'] },
      ],
    };
    expect(live.validatePolicyDocument(document).valid).toBe(false);
    registered.add('widget');
    expect(live.validatePolicyDocument(document).valid).toBe(true);
  });

  test('without resource types or denial codes, any type and code pass', () => {
    const open = createIam({ prefix: 'srn:', modules: [] });
    expect(
      open.validatePolicyDocument({
        statement: [
          {
            effect: 'Deny',
            action: ['*'],
            resource: ['srn:anything/x'],
            denial: { code: 'ANY', message: 'm' },
          },
        ],
      }).valid
    ).toBe(true);
  });
});

describe('carriesDenial', () => {
  test('tells a document carrying a denial', () => {
    expect(
      carriesDenial({
        statement: [
          { effect: 'Allow', action: ['*'] },
          {
            effect: 'Deny',
            action: ['*'],
            denial: { code: 'A', message: 'b' },
          },
        ],
      })
    ).toBe(true);
    expect(carriesDenial({ statement: [{ effect: 'Allow' }, 'x'] })).toBe(
      false
    );
    expect(carriesDenial(null)).toBe(false);
  });
});

describe('a registry that changes at runtime', () => {
  const registered: string[] = [];
  let modules: readonly CatalogModule[] = [
    { module: 'tasks', actions: [{ action: 'tasks:GetTask' }] },
  ];
  const live = createIam({
    prefix: 'srn:',
    modules: () => {
      return modules;
    },
    denialCodes: (code) => {
      return registered.includes(code);
    },
  });
  const allow = (action: string) => {
    return live.validatePolicyDocument({
      statement: [{ effect: 'Allow', action: [action] }],
    });
  };

  test('validates against the modules the getter returns now', () => {
    expect(allow('notes:GetNote').valid).toBe(false);
    const catalog = live.catalog;
    modules = [
      ...modules,
      { module: 'notes', actions: [{ action: 'notes:GetNote' }] },
    ];
    expect(allow('notes:GetNote').valid).toBe(true);
    expect(live.catalog).not.toBe(catalog);
  });

  test('keeps the catalog while the getter returns the same list', () => {
    expect(live.catalog).toBe(live.catalog);
  });

  test('reads the denial codes on every validation', () => {
    const deny = () => {
      return live.validatePolicyDocument({
        statement: [
          {
            effect: 'Deny',
            action: ['tasks:GetTask'],
            denial: { code: 'LATE', message: 'Registered later.' },
          },
        ],
      }).valid;
    };
    expect(deny()).toBe(false);
    registered.push('LATE');
    expect(deny()).toBe(true);
  });
});

test('createPolicyValidator takes a fixed catalog', () => {
  const { validatePolicyDocument } = createPolicyValidator({
    names: createResourceNames({ prefix: 'srn:' }),
    conditions: createConditions({ namespace: 'iam' }),
    catalog: createPermissionCatalog({
      modules: [{ module: 'tasks', actions: [{ action: 'tasks:GetTask' }] }],
    }),
  });
  const allow = (action: string) => {
    return validatePolicyDocument({
      statement: [{ effect: 'Allow', action: [action] }],
    }).valid;
  };
  expect(allow('tasks:GetTask')).toBe(true);
  expect(allow('notes:GetNote')).toBe(false);
});

describe('system tags and request-context families', () => {
  const withFamilies = createIam({
    prefix: 'srn:',
    requestContextFamilies: ['CallerContext'],
    modules: [],
  });

  const conditionErrors = (args: {
    iam: { validatePolicyDocument: typeof iam.validatePolicyDocument };
    key: string;
  }): string[] => {
    const result = args.iam.validatePolicyDocument({
      statement: [
        {
          effect: 'Deny',
          action: ['*'],
          condition: { StringEquals: { [args.key]: 'x' } },
        },
      ],
    });
    return result.valid ? [] : result.errors;
  };

  test('accepts a system-tag key in every deployment', () => {
    expect(conditionErrors({ iam, key: 'iam:SystemTag/team' })).toEqual([]);
  });

  test('accepts a key of a configured family', () => {
    expect(
      conditionErrors({ iam: withFamilies, key: 'iam:CallerContext/product' })
    ).toEqual([]);
  });

  test.each([
    [iam, 'iam:CallerContext/product'],
    [withFamilies, 'iam:Unknown/product'],
    [withFamilies, 'iam:CallerContext/'],
    [withFamilies, 'iam:SystemTag/'],
  ])('refuses %#: %s', (deployment, key) => {
    expect(conditionErrors({ iam: deployment, key }).join('\n')).toContain(
      'is not a condition key'
    );
  });

  test('names the system-tag key and the families among the valid keys', () => {
    expect(
      conditionErrors({ iam: withFamilies, key: 'iam:Owner' }).join('\n')
    ).toMatch(/iam:SystemTag\/<tag>.*iam:CallerContext\/<key>/);
  });
});
