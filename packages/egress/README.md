# @ttoss/egress

One guard for every server-side request to a URL a tenant chose (webhooks, tool calls, OAuth token endpoints): such a request reaches the public internet and nothing else, unless an operator allowlists it.

It checks:

- **The resolved address**, not the name: `evil.com` can A-record to `169.254.169.254`.
- **Again at connect**, on the address the socket dials: a rebinding resolver can answer the check and the connection differently.
- **Every redirect hop**: redirects are followed here, not by undici, and credential headers are dropped on a cross-origin hop.

## Installation

```bash
pnpm add @ttoss/egress
```

## Usage

### `egressFetch`

A `fetch` with every guard applied:

```ts
import { egressFetch, parseEgressAllowlist } from '@ttoss/egress';

const allowlist = parseEgressAllowlist(process.env.EGRESS_ALLOWED_HOSTS);

const fetchWebhook = egressFetch({ allowlist, noun: 'Webhook URL' });

const response = await fetchWebhook(webhook.url, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(event),
});
```

| Option                    | Default       | Meaning                                                              |
| ------------------------- | ------------- | -------------------------------------------------------------------- |
| `allowlist`               | empty         | Destinations allowed beyond the public internet                      |
| `maxRedirects`            | `5`           | Redirects followed before `too_many_redirects`                       |
| `redact`                  | none          | Values kept out of a refusal (see [Redaction](#redaction))           |
| `noun`                    | `Destination` | What a refusal's message calls the destination                       |
| `onRequest`               | none          | Called before each hop goes on the wire, once its check passed       |
| `credentialHeaders`       | none          | Your own credential headers, dropped on a cross-origin redirect      |
| `strippedOnEveryRedirect` | none          | Headers dropped on every redirect                                    |
| `unresolved`              | `'refuse'`    | A host resolving to no address before the request (see below)        |
| `fetch`                   | undici's      | The `fetch` each hop runs on (see [Injected fetch](#injected-fetch)) |

`Authorization`, `Cookie`, `Proxy-Authorization` and `X-Amz-Security-Token` are always dropped on a cross-origin redirect. `301`, `302` and `303` continue as a `GET` without a body; `307` and `308` keep the method and body.

#### A host that does not resolve yet

By default a host that resolves to no address before the request is refused as `unresolved`. `unresolved: 'connect'` sends it on with the egress agent as `dispatcher`, whose lookup at connect refuses it (`unresolved`) unless it resolves by then, and only to allowed addresses (`non_public_address` otherwise). A host resolving to a non-allowed address is refused before the request either way.

```ts
const guarded = egressFetch({ allowlist, unresolved: 'connect' });
```

`assertEgressAllowed` has no such option: it returns before any request, so nothing would check the host at connect.

#### Leaving redirects to the caller

`redirect: 'manual'` on a request returns a `3xx` unfollowed, with its status, `Location` and body, for a caller that records the redirect rather than following it. The URL is still checked before the request and the address again at connect.

```ts
const response = await fetchWebhook(webhook.url, {
  method: 'POST',
  body,
  redirect: 'manual',
});
```

#### Injected fetch

`fetch` runs each hop on a `fetch` of your choice, called with the URL and an `init` whose `dispatcher` is the egress agent (an address literal needs no agent and gets none). Refusals surface as an `EgressBlockedError` as with the default.

```ts
const guarded = egressFetch({ allowlist, fetch: globalThis.fetch });
```

The default is undici's `fetch`, from the same undici as the agent. A global `fetch` must come from a Node whose bundled undici accepts this package's undici 8 `Agent`: Node 26's does; Node 22's (undici 6) rejects it with `invalid onRequestStart method`. Types follow the runtime: `EgressTransport` and `EgressDispatcher` are undici 8's types, so `globalThis.fetch` and the agent (`createEgressAgent`'s too) fit global `fetch`'s `RequestInit['dispatcher']` with no cast when `@types/node` bundles undici-types 8 (`@types/node` 26) and the `dom` lib is off. With `@types/node` 24 (undici-types 7) they do not fit, matching a runtime that may not accept the agent; with the `dom` lib, global `RequestInit` has no `dispatcher` at all.

### `createEgressAgent`

The check at connect, as an undici `Agent`, for a client of your own:

```ts
import { createEgressAgent } from '@ttoss/egress';
import { fetch } from 'undici';

const dispatcher = createEgressAgent({ allowlist });

const response = await fetch(url, { dispatcher, redirect: 'manual' });
```

A refused connection rejects with a `TypeError` whose `cause` is an `EgressBlockedError`. The agent does not check redirects or the scheme: follow redirects with `egressFetch`, or check each URL with `assertEgressAllowed`. `createEgressLookup({ allowlist })` is the same check as a `dns.lookup`-shaped function for any `connect.lookup`.

### `assertEgressAllowed`

Checks a URL before it is saved or requested:

```ts
import { assertEgressAllowed, EgressBlockedError } from '@ttoss/egress';

try {
  await assertEgressAllowed({ url: input.url, allowlist });
} catch (error) {
  if (error instanceof EgressBlockedError) {
    // error.reason, error.host, error.url, error.address
  }
  throw error;
}
```

`lookup` replaces DNS resolution: `(hostname) => Promise<{ address, family }[]>`.

`EgressBlockedError.reason`:

| Reason               | When                                                      |
| -------------------- | --------------------------------------------------------- |
| `invalid_url`        | The URL does not parse                                    |
| `scheme`             | The scheme is not `http` or `https`                       |
| `non_public_address` | The host is, or resolves to, a non-public address or name |
| `unresolved`         | The host resolves to no address                           |
| `redirect`           | A redirect's `Location` does not parse                    |
| `too_many_redirects` | More redirects than `maxRedirects`                        |

### Allowlist

`parseEgressAllowlist(raw)` parses a comma-separated list and throws a `TypeError` on a malformed entry, so an operator never believes a host is allowed when it is not.

| Entry          | Allows                                                     |
| -------------- | ---------------------------------------------------------- |
| `ollama`       | That host on any port, whatever it resolves to             |
| `server:5047`  | That host on that port                                     |
| `[::1]:8080`   | An IPv6 literal on that port                               |
| `*.svc.local`  | Any host ending in `.svc.local`                            |
| `10.42.0.0/16` | Any name resolving into that range, and literals within it |

The connect-time check does not know the port, so a `host:port` entry applies there only through `egressFetch`, which checks the port before it connects. `isAddressAllowed({ address, allowlist })` answers for one address.

### Redaction

A URL can carry secrets (a token in a query string or a path). `redact` keeps them out of a refusal's `message`, `url` and `host`, case-blind and in percent-encoded form too:

```ts
egressFetch({
  redact: [apiKey, { value: token, replacement: '{{secret:token}}' }],
});
```

A bare value reads `[REDACTED]`.

### Capped bodies

```ts
import { readCappedBody, readCappedText } from '@ttoss/egress';

const bytes = await readCappedBody({
  response,
  maxBytes: 1_000_000,
  onOverflow: () => new Error('Response too large'), // or 'cut'
  onReadError: 'rethrow', // or ({ error }) => new MyError(error)
});

const text = await readCappedText({
  response,
  maxBytes: 64_000,
  refusal: () => new Error('Response too large'),
  onReadError: ({ error }) => new Error('Read failed', { cause: error }),
});
```

The body is read chunk by chunk and never buffered whole. `readCappedText` refuses an oversized `2xx` and cuts any other status's body, which only explains the status.

## Classification

`isPublicAddress(address)` answers whether a literal is publicly routable. An address that does not parse is not public. `isNonPublicHostName(hostname)` answers for names.

| Family | Not public                                                                                                                                                                                                                                          |
| ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| IPv4   | `0.0.0.0/8`, `10.0.0.0/8`, `100.64.0.0/10`, `127.0.0.0/8`, `169.254.0.0/16` (cloud metadata), `172.16.0.0/12`, `192.0.0.0/24`, `192.0.2.0/24`, `192.168.0.0/16`, `198.18.0.0/15`, `198.51.100.0/24`, `203.0.113.0/24`, `224.0.0.0/4`, `240.0.0.0/4` |
| IPv6   | `::/96` (unspecified, loopback, IPv4-compatible), `100::/64`, `2001::/32` (Teredo), `2001:db8::/32`, `2002::/16` (6to4), `64:ff9b:1::/48`, `fc00::/7`, `fe80::/10`, `fec0::/10`, `ff00::/8`                                                         |
| Names  | `localhost`, `*.localhost`, `*.local`, `*.internal`                                                                                                                                                                                                 |

IPv4-mapped (`::ffff:0:0/96`) and NAT64 (`64:ff9b::/96`) addresses are unwrapped and the embedded IPv4 address is classified: `::ffff:127.0.0.1` is refused, `64:ff9b::8.8.8.8` is allowed. The ranges are exported as `NON_PUBLIC_IPV4` and `NON_PUBLIC_IPV6`.

A local name is refused without resolving it unless a host entry allowlists it; a CIDR entry does not. Addresses are parsed by the package's own parser, not `node:net`, so the code that decides is the code that rejects.
