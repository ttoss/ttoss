export type MetadataErrorCode =
  | 'not_an_object'
  | 'invalid_json'
  | 'invalid_value'
  | 'too_large'
  | 'too_deep'
  | 'too_many_conditions'
  | 'empty_filter'
  | 'unknown_operator'
  | 'invalid_operand';

/**
 * A refused bag or filter. `message` is for developers; a product that shows
 * its own text (another language, a problem document) maps `code` and `field`.
 */
export class MetadataError extends Error {
  readonly code: MetadataErrorCode;
  /** The metadata field at fault, when one is. */
  readonly field?: string;

  constructor(args: {
    code: MetadataErrorCode;
    message: string;
    field?: string;
  }) {
    super(args.message);
    this.name = 'MetadataError';
    this.code = args.code;
    this.field = args.field;
  }
}
