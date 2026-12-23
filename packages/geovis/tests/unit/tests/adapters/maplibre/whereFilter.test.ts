import { featureFilter } from '@maplibre/maplibre-gl-style-spec';
import { matchesMetadataFilter, readMetadataFilter } from '@ttoss/metadata';
import { layerFilterToExpression } from 'src/adapters/maplibre/layerFilter';

const FEATURES: Array<Record<string, unknown>> = [
  {},
  { year: 2020, uf: 'SP', capital: true },
  { year: 2024, uf: 'RJ', capital: false },
  { year: '2024', uf: 'sp' },
  { year: null, uf: null },
  { year: true, uf: 7 },
  { year: { from: 2020 }, uf: ['SP'] },
  { year: 0, uf: '' },
  { $id: 'a', $type: 'b', uf: 'S%_' },
];

const WHERES: Array<Record<string, unknown>> = [
  {},
  { uf: 'SP' },
  { year: 2024 },
  { capital: false },
  { uf: null },
  { uf: { neq: 'SP' } },
  { uf: { neq: null } },
  { uf: { in: ['SP', 'RJ'] } },
  { uf: { in: ['SP', 7, null] } },
  { uf: { not_in: ['SP', 'RJ'] } },
  { year: { gte: 2020, lt: 2024 } },
  { year: { gt: '2020' } },
  { uf: { gt: 'RJ', lte: 'SP' } },
  { uf: { prefix: 'S' } },
  { uf: { prefix: 'S%' } },
  { uf: { prefix: '' } },
  { uf: { exists: true } },
  { uf: { exists: false } },
  { $id: { exists: true } },
  { $type: 'b' },
  { year: 2024, uf: 'RJ' },
  { $or: [{ uf: 'SP' }, { year: { gte: 2024 } }] },
  { $and: [{ uf: 'SP' }, { capital: true }] },
  { $not: { year: { gt: 1 } } },
  { $not: { uf: { prefix: 'S' } } },
  { $not: { $or: [{ uf: { in: ['SP'] } }, { capital: false }] } },
];

/** Runs the expression in MapLibre's own evaluator. */
const mapLibreMatches = (args: {
  where: Record<string, unknown>;
  properties: Record<string, unknown>;
}): boolean => {
  const expression = layerFilterToExpression({ where: args.where });
  return featureFilter(expression as never, 'layers[0].filter').filter(
    { zoom: 0 } as never,
    { type: 1, properties: args.properties } as never
  );
};

describe('a `where` filter in MapLibre', () => {
  let warn: jest.SpyInstance;

  beforeEach(() => {
    warn = jest.spyOn(console, 'warn').mockImplementation();
  });

  afterEach(() => {
    warn.mockRestore();
  });

  test.each(
    WHERES.map((where) => {
      return [JSON.stringify(where), where] as const;
    })
  )('%s selects what the grammar says', (_name, where) => {
    const filter = readMetadataFilter(where);
    const expected = FEATURES.filter((metadata) => {
      return matchesMetadataFilter({ filter, metadata });
    });
    const selected = FEATURES.filter((properties) => {
      return mapLibreMatches({ where, properties });
    });

    expect(selected).toEqual(expected);
    expect(warn).not.toHaveBeenCalled();
  });
});
