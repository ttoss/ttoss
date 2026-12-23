# @ttoss/metadata-postgresdb

Compiles [`@ttoss/metadata`](https://ttoss.dev/docs/modules/packages/metadata) filters into a Sequelize `where` over a
`jsonb` column.

## Installation

```bash
pnpm add @ttoss/metadata @ttoss/metadata-postgresdb sequelize
```

## Usage

```ts
import { parseMetadataFilter } from '@ttoss/metadata';
import { toMetadataWhere } from '@ttoss/metadata-postgresdb';
import { Op } from 'sequelize';

const filter = parseMetadataFilter(ctx.query.metadata);

await Dataset.findAll({
  where: {
    [Op.and]: [
      { projectId },
      policyWhere,
      toMetadataWhere({ filter, column: 'Dataset.metadata' }),
    ],
  },
});
```

Compose it under `Op.and`, as above. Spreading two clauses into one object
drops one of them when both use the same operator, and the one dropped may be
the access policy.

- `column` is the database column, qualified by its table's alias when a join
  makes the bare name ambiguous. It must be `jsonb` and hold objects or `NULL`.
- The rows selected are exactly those `matchesMetadataFilter` passes. A row with
  no bag is an empty bag, and `$not` never drops it as `NULL`.
- Text orders by code point, whatever the database's collation is.
- No filter compiles to `{}`.

## Indexing

`eq` and `in` are containment (`@>`), which a GIN index on the column answers:

```ts
indexes: [{ using: 'gin', fields: ['metadata'] }];
```

Ranges, `prefix`, `exists` and anything under `$not` are tested on the rows the
other conditions leave, so pair them with a condition that narrows, such as the
project.
