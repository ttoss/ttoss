import { readCappedBody, readCappedText } from 'src/index';
import { Response as UndiciResponse } from 'undici';

const encoder = new TextEncoder();

const streamOf = (chunks: string[]): ReadableStream<Uint8Array> => {
  return new ReadableStream<Uint8Array>({
    start: (controller) => {
      for (const chunk of chunks) controller.enqueue(encoder.encode(chunk));
      controller.close();
    },
  });
};

const failingStream = (): ReadableStream<Uint8Array> => {
  let sent = false;
  return new ReadableStream<Uint8Array>({
    pull: (controller) => {
      if (!sent) {
        sent = true;
        controller.enqueue(encoder.encode('abc'));
        return;
      }
      controller.error(new Error('socket hang up'));
    },
  });
};

class TooLarge extends Error {}
class ReadFailed extends Error {}

describe('readCappedBody', () => {
  test('reads a body within the cap', async () => {
    const body = await readCappedBody({
      response: new Response(streamOf(['hello ', 'world'])),
      maxBytes: 100,
      onOverflow: 'cut',
      onReadError: 'rethrow',
    });
    expect(new TextDecoder().decode(body)).toBe('hello world');
  });

  test('reads a body of exactly the cap', async () => {
    const body = await readCappedBody({
      response: new Response(streamOf(['12345'])),
      maxBytes: 5,
      onOverflow: () => {
        return new TooLarge();
      },
      onReadError: 'rethrow',
    });
    expect(body.byteLength).toBe(5);
  });

  test('reads an undici Response too', async () => {
    const body = await readCappedBody({
      response: new UndiciResponse('from undici'),
      maxBytes: 100,
      onOverflow: 'cut',
      onReadError: 'rethrow',
    });
    expect(new TextDecoder().decode(body)).toBe('from undici');
  });

  test('answers an empty body for a response with none', async () => {
    const body = await readCappedBody({
      response: new Response(null, { status: 204 }),
      maxBytes: 10,
      onOverflow: 'cut',
      onReadError: 'rethrow',
    });
    expect(body.byteLength).toBe(0);
  });

  test("cuts an oversized body at the cap with 'cut'", async () => {
    const body = await readCappedBody({
      response: new Response(streamOf(['abcd', 'efgh', 'ijkl'])),
      maxBytes: 6,
      onOverflow: 'cut',
      onReadError: 'rethrow',
    });
    expect(new TextDecoder().decode(body)).toBe('abcdef');
  });

  test('refuses an oversized body with the overflow error', async () => {
    await expect(
      readCappedBody({
        response: new Response(streamOf(['abcd', 'efgh'])),
        maxBytes: 6,
        onOverflow: () => {
          return new TooLarge();
        },
        onReadError: 'rethrow',
      })
    ).rejects.toBeInstanceOf(TooLarge);
  });

  test('refuses on a declared Content-Length before reading', async () => {
    const stream = streamOf(['tiny']);
    const cancel = jest.spyOn(stream, 'cancel');
    await expect(
      readCappedBody({
        response: new Response(stream, {
          headers: { 'content-length': '1000' },
        }),
        maxBytes: 10,
        onOverflow: () => {
          return new TooLarge();
        },
        onReadError: 'rethrow',
      })
    ).rejects.toBeInstanceOf(TooLarge);
    expect(cancel).toHaveBeenCalled();
  });

  test('ignores a declared Content-Length that is not a number', async () => {
    const body = await readCappedBody({
      response: {
        ok: true,
        headers: new Headers({ 'content-length': 'lots' }),
        body: streamOf(['ok']),
      },
      maxBytes: 10,
      onOverflow: () => {
        return new TooLarge();
      },
      onReadError: 'rethrow',
    });
    expect(new TextDecoder().decode(body)).toBe('ok');
  });

  test("rethrows a mid-read failure with 'rethrow'", async () => {
    await expect(
      readCappedBody({
        response: new Response(failingStream()),
        maxBytes: 100,
        onOverflow: 'cut',
        onReadError: 'rethrow',
      })
    ).rejects.toThrow('socket hang up');
  });

  test('maps a mid-read failure through onReadError', async () => {
    const onReadError = jest.fn(() => {
      return new ReadFailed();
    });
    await expect(
      readCappedBody({
        response: new Response(failingStream()),
        maxBytes: 100,
        onOverflow: 'cut',
        onReadError,
      })
    ).rejects.toBeInstanceOf(ReadFailed);
    expect(onReadError).toHaveBeenCalledWith({
      error: expect.objectContaining({ message: 'socket hang up' }),
    });
  });
});

describe('readCappedText', () => {
  const refusal = () => {
    return new TooLarge();
  };
  const onReadError = () => {
    return new ReadFailed();
  };

  test('decodes a body within the cap', async () => {
    await expect(
      readCappedText({
        response: new Response(streamOf(['olá'])),
        maxBytes: 100,
        refusal,
        onReadError,
      })
    ).resolves.toBe('olá');
  });

  test('refuses an oversized 2xx body', async () => {
    await expect(
      readCappedText({
        response: new Response(streamOf(['abcdefgh'])),
        maxBytes: 4,
        refusal,
        onReadError,
      })
    ).rejects.toBeInstanceOf(TooLarge);
  });

  test('cuts an oversized error body, which only explains the status', async () => {
    await expect(
      readCappedText({
        response: new Response(streamOf(['abcdefgh']), { status: 500 }),
        maxBytes: 4,
        refusal,
        onReadError,
      })
    ).resolves.toBe('abcd');
  });

  test('maps a mid-read failure to the caller error', async () => {
    await expect(
      readCappedText({
        response: new Response(failingStream()),
        maxBytes: 100,
        refusal,
        onReadError,
      })
    ).rejects.toBeInstanceOf(ReadFailed);
  });
});
