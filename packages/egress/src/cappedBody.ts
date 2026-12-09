type ReadErrorMapper = (args: { error: unknown }) => Error;

type CappedBodyReader = {
  read: () => Promise<ReadableStreamReadResult<Uint8Array>>;
  cancel: () => Promise<void>;
};

/** What a capped read needs of a response: global and undici's both fit. */
export type CappedResponse = {
  ok: boolean;
  headers: { get: (name: string) => string | null };
  body: {
    getReader: () => CappedBodyReader;
    cancel: () => Promise<void>;
  } | null;
};

const declaredLength = (response: CappedResponse): number => {
  const declared = Number(response.headers.get('content-length'));
  return Number.isFinite(declared) ? declared : 0;
};

const concat = (chunks: Uint8Array[]): Uint8Array => {
  const body = new Uint8Array(
    chunks.reduce((sum, chunk) => {
      return sum + chunk.byteLength;
    }, 0)
  );
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return body;
};

const readChunks = async (args: {
  reader: CappedBodyReader;
  maxBytes: number;
  refusal: (() => Error) | null;
  read: (
    reader: CappedBodyReader
  ) => Promise<ReadableStreamReadResult<Uint8Array>>;
}): Promise<Uint8Array[]> => {
  const { reader, maxBytes, refusal } = args;
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await args.read(reader);
    if (done) return chunks;
    const room = maxBytes - total;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel();
      if (refusal) throw refusal();
      chunks.push(value.subarray(0, room));
      return chunks;
    }
    chunks.push(value);
  }
};

/**
 * Reads a body of at most `maxBytes` chunk by chunk, so an oversized body is
 * never buffered whole; a declared `Content-Length` can be absent or wrong.
 * `onOverflow` and `onReadError` are required so each caller states what an
 * oversized body (`'cut'` keeps its first `maxBytes`) and a body failing
 * mid-read (`'rethrow'` leaves it to an enclosing handler) are.
 */
export const readCappedBody = async (args: {
  response: CappedResponse;
  maxBytes: number;
  onOverflow: 'cut' | (() => Error);
  onReadError: 'rethrow' | ReadErrorMapper;
}): Promise<Uint8Array> => {
  const { response, maxBytes, onOverflow, onReadError } = args;
  const refusal = onOverflow === 'cut' ? null : onOverflow;
  const read = async (reader: CappedBodyReader) => {
    try {
      return await reader.read();
    } catch (error) {
      if (onReadError === 'rethrow') throw error;
      throw onReadError({ error });
    }
  };

  if (refusal && declaredLength(response) > maxBytes) {
    await response.body?.cancel();
    throw refusal();
  }
  if (!response.body) return new Uint8Array(0);

  const reader = response.body.getReader();
  return concat(await readChunks({ reader, maxBytes, refusal, read }));
};

/**
 * A body as text within `maxBytes`. An oversized 2xx is refused with
 * `refusal`; any other status's body only explains the status, so it is cut.
 */
export const readCappedText = async (args: {
  response: CappedResponse;
  maxBytes: number;
  refusal: () => Error;
  onReadError: ReadErrorMapper;
}): Promise<string> => {
  const body = await readCappedBody({
    response: args.response,
    maxBytes: args.maxBytes,
    onOverflow: args.response.ok ? args.refusal : 'cut',
    onReadError: args.onReadError,
  });
  return new TextDecoder().decode(body);
};
