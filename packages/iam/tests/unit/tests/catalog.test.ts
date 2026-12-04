import { createPermissionCatalog, isActionShape } from 'src/index';

const catalog = createPermissionCatalog({
  modules: [
    {
      module: 'tasks',
      actions: [
        { action: 'tasks:GetTask', operationId: 'getTask' },
        { action: 'tasks:ListTasks', operationId: 'listTasks' },
        {
          action: 'tasks:TransitionTask',
          operationId: 'transitionTask',
          description: 'Move a task',
          conditionKeys: ['tasks:Transition'],
        },
      ],
    },
    { module: 'agents', actions: [{ action: 'agents:GetAgent' }] },
  ],
});

describe('isActionShape', () => {
  test.each([
    ['*', true],
    ['tasks:*', true],
    ['tasks:GetTask', true],
    ['tasks', false],
    ['tasks:Get*', false],
    [':GetTask', false],
  ])('%s is %s', (action, expected) => {
    expect(isActionShape(action)).toBe(expected);
  });
});

describe('createPermissionCatalog', () => {
  test('lists modules and actions sorted', () => {
    expect(catalog.listModules()).toEqual(['agents', 'tasks']);
    expect(catalog.listActions()).toEqual([
      'agents:GetAgent',
      'tasks:GetTask',
      'tasks:ListTasks',
      'tasks:TransitionTask',
    ]);
  });

  test.each([
    ['*', true],
    ['tasks:*', true],
    ['tasks:GetTask', true],
    ['memories:*', false],
    ['tasks:DeleteTask', false],
  ])('knows %s: %s', (action, expected) => {
    expect(catalog.isKnownAction(action)).toBe(expected);
  });

  test('an empty catalog knows only *', () => {
    const empty = createPermissionCatalog({ modules: [] });
    expect(empty.isKnownAction('*')).toBe(true);
    expect(empty.isKnownAction('tasks:GetTask')).toBe(false);
    expect(empty.isKnownAction('tasks:*')).toBe(false);
  });

  test('matches actions against a pattern', () => {
    expect(catalog.actionsMatching('tasks:Get*')).toEqual(['tasks:GetTask']);
    expect(catalog.actionsMatching('*')).toHaveLength(4);
    expect(catalog.actionsMatching('memories:*')).toBeNull();
    expect(catalog.actionsMatching('nothing')).toBeNull();
  });

  test('maps operations and condition keys', () => {
    expect(catalog.actionForOperation('transitionTask')).toBe(
      'tasks:TransitionTask'
    );
    expect(catalog.actionForOperation('unknown')).toBeUndefined();
    expect([...catalog.conditionKeysOf('tasks:TransitionTask')]).toEqual([
      'tasks:Transition',
    ]);
    expect(catalog.conditionKeysOf('tasks:GetTask').size).toBe(0);
    expect(catalog.conditionKeysOf('unknown:Action').size).toBe(0);
    expect(catalog.listActionConditionKeys()).toEqual(['tasks:Transition']);
    expect(catalog.describeAction('tasks:TransitionTask')?.description).toBe(
      'Move a task'
    );
  });

  test.each([
    [[{ module: 'bad module', actions: [] }], 'must match'],
    [
      [
        { module: 'a', actions: [] },
        { module: 'a', actions: [] },
      ],
      'declared twice',
    ],
    [
      [{ module: 'a', actions: [{ action: 'b:Get' }] }],
      "must be 'a:<Operation>'",
    ],
    [
      [{ module: 'a', actions: [{ action: 'a:*' }] }],
      "must be 'a:<Operation>'",
    ],
    [
      [
        {
          module: 'a',
          actions: [
            { action: 'a:One', operationId: 'op' },
            { action: 'a:Two', operationId: 'op' },
          ],
        },
      ],
      "maps to 'a:One' and 'a:Two'",
    ],
  ])('refuses %j', (modules, message) => {
    expect(() => {
      return createPermissionCatalog({ modules });
    }).toThrow(message);
  });

  test('an action listed twice merges its keys', () => {
    const merged = createPermissionCatalog({
      modules: [
        {
          module: 'a',
          actions: [
            { action: 'a:Get', operationId: 'getA', conditionKeys: ['a:X'] },
            { action: 'a:Get', operationId: 'getA', conditionKeys: ['a:Y'] },
          ],
        },
      ],
    });
    expect([...merged.conditionKeysOf('a:Get')]).toEqual(['a:X', 'a:Y']);
  });
});
