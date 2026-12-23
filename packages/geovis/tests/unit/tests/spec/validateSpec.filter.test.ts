import { validateSpec } from 'src/spec/validateSpec';

const specWith = (filter: unknown) => {
  return {
    engine: 'maplibre',
    sources: [
      {
        id: 'src',
        type: 'geojson',
        data: { type: 'FeatureCollection', features: [] },
      },
    ],
    layers: [{ id: 'lyr', sourceId: 'src', geometry: 'point', filter }],
  };
};

describe('validateSpec — layer filter', () => {
  test.each([
    ['one predicate', { property: 'uf', operator: 'eq', value: 'SP' }],
    ['a where', { where: { year: { gte: 2020 }, $or: [{ uf: 'SP' }] } }],
    ['an empty where', { where: {} }],
  ])('accepts %s', (_name, filter) => {
    expect(validateSpec(specWith(filter))).toMatchObject({
      status: 'resolved',
    });
  });

  test.each([
    ['an unknown key', { property: 'uf', operator: 'eq', value: 1, x: 1 }],
    ['a predicate with no value', { property: 'uf', operator: 'eq' }],
    ['a where beside a predicate', { where: {}, property: 'uf' }],
    ['a where that is not an object', { where: [] }],
  ])('refuses %s in the schema', (_name, filter) => {
    expect(validateSpec(specWith(filter))).toMatchObject({
      status: 'invalid',
      issues: expect.arrayContaining([
        expect.objectContaining({
          subject: { path: expect.stringMatching(/^\/layers\/0\/filter/) },
        }),
      ]),
    });
  });

  test('names the layer whose where the grammar refuses', () => {
    const result = validateSpec(specWith({ where: { year: { above: 1 } } }));

    expect(result).toMatchObject({
      status: 'invalid',
      issues: [
        {
          code: 'invalid-schema',
          subject: { path: 'layers[lyr].filter.where', id: 'lyr' },
          message: expect.stringContaining('year'),
        },
      ],
    });
  });
});
