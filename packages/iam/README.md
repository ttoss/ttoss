# @ttoss/iam

Policy-based access control for an API: resource names, a permission catalog,
policy validation and policy evaluation. Pure TypeScript with no runtime
dependencies. Storage, credentials and request handling belong to the
application.

## Installation

```bash
pnpm add @ttoss/iam
```

## Concepts

| Concept         | Example                                                               |
| --------------- | --------------------------------------------------------------------- |
| Resource name   | `srn:project/prj_1/task/tsk_1`                                        |
| Pattern         | `*`, `srn:project/prj_1`, `srn:project/*/task`, `srn:**/task/t?`      |
| Action          | `tasks:GetTask`, `tasks:*`, `*`                                       |
| Policy document | `{ statement: [{ effect, action, resource?, condition?, denial? }] }` |
| Owner           | `'top'`, or the node a policy belongs to: `{ type: 'project', id }`   |
| Policy sets     | `OwnedPolicy[][]`: every set must allow                               |

- A pattern reaches a name when it matches the name or any ancestor of it, so
  `srn:project/prj_1` reaches every resource under that project.
- An `Allow` acts only within its owner's reach; a `Deny` applies wherever it
  matches and wins. Nothing allows by default.
- A `Deny` may carry a `denial` (`{ code, message, meta? }`) that is returned
  with the refusal.
- Conditions use the operators in `CONDITION_OPERATORS` (`StringEquals`,
  `StringNotEquals`, `StringLike`) over platform keys (`iam:ResourceType`,
  `iam:ResourceTag/<tag>`, `iam:RequestTag/<tag>`, `iam:SystemTag/<tag>`), the
  keys of each request-context family the deployment declares
  (`iam:CallerContext/<key>`) and the action keys the catalog declares. A key or variable the check does not supply, or an
  operator outside that list, makes an `Allow` grant nothing and a `Deny`
  apply, in a check and in a listed row alike.

## Usage

```ts
import { createIam, ownedBy } from '@ttoss/iam';

const iam = createIam({
  prefix: 'srn:',
  pathAliasRootType: 'project', // enables srn:project/<id>/path/<segments>
  namespace: 'iam', // the default
  variables: ['iam:ActorId'],
  resourceTypes: ['project', 'task'],
  denialCodes: ['TASK_LOCKED'],
  modules: [
    {
      module: 'tasks',
      actions: [
        { action: 'tasks:GetTask', operationId: 'getTask' },
        {
          action: 'tasks:TransitionTask',
          operationId: 'transitionTask',
          conditionKeys: ['tasks:Transition'],
        },
      ],
    },
  ],
});
```

### Validate a policy

```ts
const result = iam.validatePolicyDocument(body);

if (!result.valid) {
  throw new Error(result.errors.join('\n'));
}

result.document; // PolicyDocument
```

Validation refuses unknown actions, malformed patterns, types outside
`resourceTypes`, condition keys nothing supplies, undeclared variables and
denial codes outside `denialCodes`. Each of these would otherwise make a
`Deny` silently never match.

For a registry that changes at runtime, `resourceTypes` and `denialCodes` may
be predicates, `(value) => boolean`, and `modules` a getter. The getter is read
on every validation; the catalog is rebuilt only when it returns a new list,
so return the same array until a module registers:

```ts
const iam = createIam({
  prefix: 'srn:',
  modules: () => registry.modules(), // a new array only on register/unregister
  resourceTypes: (type) => registry.hasType(type),
  denialCodes: (code) => registry.hasDenialCode(code),
});
```

`OwnedPolicy`, `PolicySets`, `LabeledPolicySets` and `ownedBy` take the
platform's owner type, such as `OwnedPolicy<'top' | { type: 'project'; id: string }>`.

### Decide a check

```ts
const policies = ownedBy({
  owner: { type: 'project', id: 'prj_1' },
  documents: [result.document],
});

const decision = iam.decideOnChain({
  policies,
  action: 'tasks:GetTask',
  chain: {
    name: 'srn:project/prj_1/task/tsk_1',
    links: [], // live ancestors outside the name, such as a share
    tagBags: [{ team: 'red' }], // one bag per tagged node
  },
});

decision.allowed; // boolean
decision.denial; // the denial of the Deny that decided, or null
```

### Authorize requests

`createAuthorizer` checks labeled policy sets (a principal and the sets it
holds) and records which principal refused each check:

```ts
import { createAuthorizer } from '@ttoss/iam';

const authorizer = createAuthorizer<string>({
  evaluator: iam.evaluator,
  getSets: async (check) => {
    return [
      { principal: 'user', sets: [userPolicies] },
      { principal: 'api_key', sets: [keyPolicies] },
    ];
  },
  loadLinks: async ({ name }) => {
    return [];
  },
  defaultResource: (check) => {
    return undefined;
  },
});

await authorizer.isAllowed({
  action: 'tasks:GetTask',
  resource: 'srn:project/prj_1/task/tsk_1',
});

authorizer.refusedBy({
  action: 'tasks:GetTask',
  resource: 'srn:project/prj_1/task/tsk_1',
}); // { principal, denial } | undefined
```

A check carries the resource's `tagBags` and `systemTagBags` onto the chain it
decides (see [System tags](#system-tags)); a check giving only
`systemTagBags` pairs each with an empty tag bag.

### List the rows a policy allows

`compileRowFilter` turns policy sets into a store-independent `RowFilter` for
one listed type: a row passes exactly when `decideOnChain` allows the action on
that row. `matchesRow` reads a filter in memory; `@ttoss/iam-postgresdb`
renders it as a Sequelize `where`.

```ts
import { matchesRow } from '@ttoss/iam';

const filter = iam.compileRowFilter({
  policies: [userPolicies],
  action: 'files:GetFile',
  list: {
    root: { type: 'project', id: 'prj_1' },
    resourceType: 'file',
    hasPath: true,
    rowTagged: true,
  },
});

matchesRow({ filter, row: { id: 'fil_1', path: '/docs/a.md', tags: {} } });
```

| `list` field         | Meaning                                                                       |
| -------------------- | ----------------------------------------------------------------------------- |
| `root`               | The node every row sits under                                                 |
| `resourceType`       | The listed type                                                               |
| `parent`             | `{ type, id?, tags?, systemTags? }`: one parent, or every parent without `id` |
| `hasPath`            | Rows carry a path alias under `root`                                          |
| `rowTagged`          | Rows carry their own tag bag                                                  |
| `parentTagged`       | The parent type carries a tag bag                                             |
| `rowSystemTagged`    | Rows carry their own system-tag bag                                           |
| `parentSystemTagged` | The parent type carries a system-tag bag                                      |
| `links`              | The live links of `root`                                                      |

A filter is `all`, `none`, `and`, `or`, `not`, or a leaf over a row's `id`,
`parentId` (glob), `path` (regex) or a tag bag (`tagEquals`, `tagLike`, whose
`source` is `row`, `parent`, `rowSystem` or `parentSystem`).

### System tags

`iam:SystemTag/<tag>` reads a resource's system tags: a bag only the platform
writes, beside the tenant's `tags`. A system-tag condition never reads `tags`,
a resource-tag condition never reads system tags, and a check's `context`
cannot supply a system tag. Give `decideOnChain` one system-tag bag per entry
of `tagBags`, in the same order; a list that does not pair is refused:

```ts
iam.decideOnChain({
  policies,
  action: 'tasks:UpdateTask',
  chain: {
    name: 'srn:project/prj_1/workflow/wfl_1/task/tsk_1',
    links: [],
    tagBags: [{}, { team: 'red' }], // workflow, task
    systemTagBags: [{ product: 'devanity' }, {}],
  },
});
```

A list declares them with `rowSystemTagged`, `parentSystemTagged` and
`parent.systemTags`; the filter reads them through the `rowSystem` and
`parentSystem` tag sources.

### Request-context keys

A deployment declares families of keys whose values it supplies per check:

```ts
const iam = createIam({
  prefix: 'srn:',
  requestContextFamilies: ['CallerContext'],
  modules,
});

iam.decideOnChain({
  policies,
  action: 'tasks:UpdateTask',
  chain,
  context: { 'iam:CallerContext/product': 'devanity' },
});
```

Validation accepts `iam:CallerContext/<key>` and still refuses any other
`iam:` key. A family is PascalCase and never `ResourceType`, `ResourceTag`,
`RequestTag` or `SystemTag`. Evaluation reads the key from `context`; absent,
its clause fails closed, whatever the operator: false in an `Allow`, true in a
`Deny`. The statement's other clauses still decide, so a `Deny` exempting a
caller context applies only where they hold:

```ts
{
  effect: 'Deny',
  action: ['tasks:UpdateTask'],
  condition: {
    StringEquals: { 'iam:SystemTag/product': 'devanity' },
    StringNotEquals: { 'iam:CallerContext/product': 'devanity' },
  },
}
// no caller context: denied on devanity's tasks, allowed on every other task
```

An action condition key the check does not carry is decided the same way.
`compileRowFilter` takes the same `context` and decides such a clause once for
the request, never per row.

### Resource names

`iam.names` (or `createResourceNames({ prefix })` on its own) builds, parses
and compares names and patterns:

| Method                                 | Returns                                                    |
| -------------------------------------- | ---------------------------------------------------------- |
| `buildName({ steps })`                 | `srn:project/p/task/t`                                     |
| `buildPathAlias({ rootId, segments })` | `srn:project/p/path/docs/a%20b`                            |
| `parseName(value)`                     | `{ ok, value }` or `{ ok: false, error }`                  |
| `ancestors(name)`                      | the name and every ancestor                                |
| `matchPattern({ pattern, name })`      | whether the pattern reaches the name                       |
| `patternCovers({ outer, inner })`      | whether `outer` reaches everything `inner` does            |
| `patternsOverlap({ a, b })`            | whether some name is reached by both                       |
| `patternRegex({ pattern })`            | a regex for filtering stored names (JS and PostgreSQL `~`) |
| `patternError(pattern)`                | why a pattern is malformed, or `null`                      |

`matchGlob`, `globCovers` and `globOverlaps` do the same for actions and
condition values (`*` any run, `?` one character).
