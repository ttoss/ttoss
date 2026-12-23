import { MetadataError, readMetadataFilter } from '@ttoss/metadata';

import type { GeoVisIssue } from './result';
import type { VisualizationSpec } from './types';

/** Validates that every layer's `filter.where` is a filter the grammar reads. */
export const validateLayerFilters = (
  spec: VisualizationSpec
): GeoVisIssue[] => {
  return spec.layers.flatMap((layer): GeoVisIssue[] => {
    if (!layer.filter || !('where' in layer.filter)) return [];
    try {
      readMetadataFilter(layer.filter.where, { name: 'where' });
      return [];
    } catch (error) {
      if (!(error instanceof MetadataError)) throw error;
      return [
        {
          code: 'invalid-schema',
          subject: { path: `layers[${layer.id}].filter.where`, id: layer.id },
          message: `layer '${layer.id}' has an invalid filter: ${error.message}`,
        },
      ];
    }
  });
};
