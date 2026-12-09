import { lookup as dnsLookup } from 'node:dns/promises';

import { isNonPublicHostName, toBytes } from './address';
import {
  type EgressAllowlist,
  EMPTY_ALLOWLIST,
  isAddressAllowed,
  matchesHostEntry,
} from './allowlist';
import {
  EgressBlockedError,
  type EgressRedaction,
  redactEgressError,
} from './errors';

/** Resolves a hostname to every address it has. */
export type EgressResolver = (
  hostname: string
) => Promise<ReadonlyArray<{ address: string; family: number }>>;

const resolveAll: EgressResolver = (hostname) => {
  return dnsLookup(hostname, { all: true, verbatim: true });
};

const DEFAULT_PORTS: Record<string, number> = { 'http:': 80, 'https:': 443 };

export const DEFAULT_NOUN = 'Destination';

const ADVICE = 'Add it to the egress allowlist to allow it.';

type ShapeVerdict = { settled: true } | { settled: false; hostname: string };

/**
 * What needs no DNS: the URL parses, the scheme is http(s), and a literal or
 * local name is decided. `settled` allows the URL on that alone.
 */
const checkShape = (args: {
  url: string;
  allowlist: EgressAllowlist;
  noun: string;
}): ShapeVerdict => {
  const { url, allowlist, noun } = args;
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    throw new EgressBlockedError({
      reason: 'invalid_url',
      message: `${noun} "${url}" is not a valid URL.`,
      url,
    });
  }

  const defaultPort = DEFAULT_PORTS[parsed.protocol];
  // WHATWG keeps an IPv6 host bracketed; addresses compare unbracketed.
  const hostname = parsed.hostname.replace(/^\[|\]$/g, '').toLowerCase();
  if (defaultPort === undefined) {
    throw new EgressBlockedError({
      reason: 'scheme',
      message: `${noun} scheme "${parsed.protocol}" is not allowed; use http or https.`,
      host: hostname,
      url,
    });
  }

  const port = parsed.port === '' ? defaultPort : Number(parsed.port);
  if (matchesHostEntry({ hostname, port, allowlist })) return { settled: true };

  if (toBytes(hostname) !== null) {
    if (isAddressAllowed({ address: hostname, allowlist })) {
      return { settled: true };
    }
    throw new EgressBlockedError({
      reason: 'non_public_address',
      message: `${noun} ${hostname} is not publicly routable. ${ADVICE}`,
      host: hostname,
      url,
      address: hostname,
    });
  }

  if (isNonPublicHostName(hostname)) {
    throw new EgressBlockedError({
      reason: 'non_public_address',
      message: `${noun} "${hostname}" is a local name, not a public host. ${ADVICE}`,
      host: hostname,
      url,
    });
  }

  return { settled: false, hostname };
};

/**
 * What a name resolving to no address gets: refused, or left to the
 * connect-time lookup, which only an attached egress agent runs.
 */
export type EgressUnresolved = 'refuse' | 'connect';

/**
 * Throws unless every address `url` resolves to is allowed. Answers whether
 * the connection still has to be checked at connect: the verdict rests on DNS.
 */
export const checkDestination = async (args: {
  url: string;
  allowlist: EgressAllowlist;
  noun: string;
  unresolved: EgressUnresolved;
  lookup?: EgressResolver;
}): Promise<boolean> => {
  const { url, allowlist, noun } = args;
  const verdict = checkShape({ url, allowlist, noun });
  if (verdict.settled) return false;

  const { hostname } = verdict;
  let addresses: ReadonlyArray<{ address: string }>;
  try {
    addresses = await (args.lookup ?? resolveAll)(hostname);
  } catch {
    addresses = [];
  }
  if (addresses.length === 0) {
    if (args.unresolved === 'connect') return true;
    throw new EgressBlockedError({
      reason: 'unresolved',
      message: `${noun} host "${hostname}" could not be resolved.`,
      host: hostname,
      url,
    });
  }

  const denied = addresses.find((entry) => {
    return !isAddressAllowed({ address: entry.address, allowlist });
  });
  if (denied !== undefined) {
    throw new EgressBlockedError({
      reason: 'non_public_address',
      message: `${noun} "${hostname}" resolves to ${denied.address}, which is not publicly routable. ${ADVICE}`,
      host: hostname,
      url,
      address: denied.address,
    });
  }
  return true;
};

/**
 * Throws `EgressBlockedError` unless `url` is http(s) and reaches the public
 * internet, or the allowlist allows it. A name is checked on every address it
 * resolves to; pair it with `createEgressAgent` to check again at connect.
 */
export const assertEgressAllowed = async (args: {
  url: string;
  allowlist?: EgressAllowlist;
  lookup?: EgressResolver;
  noun?: string;
  redact?: readonly EgressRedaction[];
}): Promise<void> => {
  try {
    await checkDestination({
      url: args.url,
      allowlist: args.allowlist ?? EMPTY_ALLOWLIST,
      noun: args.noun ?? DEFAULT_NOUN,
      unresolved: 'refuse',
      lookup: args.lookup,
    });
  } catch (error) {
    throw redactEgressError({ error, redact: args.redact });
  }
};
