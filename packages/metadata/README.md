# @ttoss/metadata

Caller-owned metadata on any resource: validates the bag, reads a structured
filter over it and evaluates that filter in memory. It has no dependencies and
runs in Node.js and in the browser.
[`@ttoss/metadata-postgresdb`](https://ttoss.dev/docs/modules/packages/metadata-postgresdb) runs the same filter in
PostgreSQL.

## Installation

```bash
pnpm add @ttoss/metadata
```

## Usage

```ts
import {
  matchesMetadataFilter,
  parseMetadataFilter,
  readMetadata,
} from '@ttoss/metadata';

const metadata = readMetadata(body.metadata);

const filter = parseMetadataFilter(
  '{"status":{"in":["draft","final"]},"$or":[{"revision":{"gte":3}},{"owner":"ana"}]}'
);

matchesMetadataFilter({ filter, metadata: { status: 'final', owner: 'ana' } }); // true
```

The package stores nothing: the product keeps the bag in its own resource and
owns its routes and permissions.

## Filter

A filter is an object of fields, all of which must hold. A field's value is
either the value to match or an object of operators, all of which must hold.

| Operator                 | Passes when the field                                   |
| ------------------------ | ------------------------------------------------------- |
| a bare value, `eq`       | is exactly that value: `3` is not `"3"`                 |
| `neq`                    | is not that value, an absent field included             |
| `in`                     | is one of the values                                    |
| `not_in`                 | is none of the values, an absent field included         |
| `gt`, `gte`, `lt`, `lte` | is of the operand's type, number or text, and orders so |
| `prefix`                 | is text starting with the operand, read literally       |
| `exists`                 | is present (`true`) or absent (`false`)                 |

`$and` and `$or` take a non-empty list of filters and `$not` takes one. They
nest, and sit beside fields:

```json
{
  "region": "sul",
  "$or": [{ "year": { "gte": 2020 } }, { "reviewed": true }],
  "$not": { "source": { "prefix": "tmp/" } }
}
```

- Fields are the bag's top-level keys; `a.b` is a key holding a dot, not a path.
- A list or an object in the bag answers only to `exists`, and to negations.
- Keys written in another order read as the same filter, so its JSON can
  fingerprint a page cursor.
- Text orders by code point, so ISO 8601 dates in one format order by time.
- `$and`, `$or` and `$not` cannot be filtered as field names; any other key can.

## Errors

A refusal throws `MetadataError`, whose `code` and `field` let a product answer
in its own language and error format:

| Code                  | When                                                    |
| --------------------- | ------------------------------------------------------- |
| `not_an_object`       | The bag or a filter is not a JSON object                |
| `invalid_json`        | The filter text is not JSON                             |
| `invalid_value`       | A value or key cannot be stored (NUL, `NaN`, a `Date`…) |
| `invalid_operand`     | An operator or combinator got a value it does not take  |
| `unknown_operator`    | The operator does not exist                             |
| `empty_filter`        | A field names no operator, or a nested filter no field  |
| `too_large`           | The bag passes `maxBytes`                               |
| `too_deep`            | The bag or the filter passes `maxDepth`                 |
| `too_many_conditions` | The filter passes `maxConditions`                       |

`name` is the request field a filter's refusals speak of, for a product that asks
the same question of another bag: `data filter 'size': exists takes true or false`.

## API

| Export                                        | Returns                                                                                 |
| --------------------------------------------- | --------------------------------------------------------------------------------------- |
| `readMetadata(value, limits?)`                | The bag. Limits: `maxBytes` (65536), `maxDepth` (16)                                    |
| `readMetadataFilter(value, options?)`         | A `MetadataFilter`. Options: `name` (`metadata`), `maxDepth` (8), `maxConditions` (256) |
| `parseMetadataFilter(text, options?)`         | The same, from the JSON text of a query parameter                                       |
| `matchesMetadataFilter({ filter, metadata })` | Whether the bag passes                                                                  |

`MetadataFilter` is the tree a new backend compiles: `and`, `or`, `not`, `eq`,
`in`, `range`, `prefix` and `exists` nodes. `neq` and `not_in` read as a `not`.
