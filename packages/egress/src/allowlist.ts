import { type EgressCidr, inCidr, isPublicAddress, toBytes } from './address';

export type EgressHostEntry = {
  host: string;
  port?: number;
  wildcard: boolean;
};

/**
 * Destinations an operator allows beyond the public internet: hosts (by name
 * or literal, optionally with a port, `*.suffix` wildcards) and CIDRs.
 */
export type EgressAllowlist = {
  hosts: EgressHostEntry[];
  cidrs: EgressCidr[];
};

export const EMPTY_ALLOWLIST: EgressAllowlist = { hosts: [], cidrs: [] };

const invalidEntry = (entry: string): TypeError => {
  return new TypeError(
    `egress allowlist entry "${entry}" is not a hostname, host:port, *.suffix or CIDR.`
  );
};

const parsePort = (args: { raw: string; entry: string }): number => {
  if (!/^\d{1,5}$/.test(args.raw)) throw invalidEntry(args.entry);
  const port = Number(args.raw);
  if (port < 1 || port > 65535) throw invalidEntry(args.entry);
  return port;
};

const parseCidrEntry = (entry: string): EgressCidr => {
  const [address, prefix, ...rest] = entry.split('/');
  if (rest.length > 0 || !address || !prefix) throw invalidEntry(entry);
  const bytes = toBytes(address);
  if (!bytes || !/^\d{1,3}$/.test(prefix)) throw invalidEntry(entry);
  const bits = Number(prefix);
  if (bits > bytes.length * 8) throw invalidEntry(entry);
  return { bytes, bits };
};

const splitHostPort = (args: {
  value: string;
  entry: string;
}): { host: string; port?: number } => {
  // `[::1]:8080` is the one unambiguous way to write an IPv6 host with a port.
  const bracketed = /^\[([^\]]+)\](?::(\d+))?$/.exec(args.value);
  if (bracketed) {
    const host = bracketed[1] as string;
    if (toBytes(host) === null) throw invalidEntry(args.entry);
    return bracketed[2] === undefined
      ? { host }
      : { host, port: parsePort({ raw: bracketed[2], entry: args.entry }) };
  }
  // A bare IPv6 literal is full of colons: split a port off only when the
  // value is not itself an address.
  const lastColon =
    toBytes(args.value) === null ? args.value.lastIndexOf(':') : -1;
  if (lastColon === -1) return { host: args.value };
  return {
    host: args.value.slice(0, lastColon),
    port: parsePort({
      raw: args.value.slice(lastColon + 1),
      entry: args.entry,
    }),
  };
};

const parseHostEntry = (entry: string): EgressHostEntry => {
  const wildcard = entry.startsWith('*');
  const { host: rawHost, port } = splitHostPort({
    value: wildcard ? entry.slice(1) : entry,
    entry,
  });
  const host = rawHost.toLowerCase();
  const valid = wildcard
    ? /^\.[a-z0-9-]+(\.[a-z0-9-]+)*$/.test(host)
    : toBytes(host) !== null || /^[a-z0-9-]+(\.[a-z0-9-]+)*$/.test(host);
  if (!valid) throw invalidEntry(entry);
  return port === undefined ? { host, wildcard } : { host, port, wildcard };
};

/**
 * Parses a comma-separated allowlist. A malformed entry throws rather than
 * being dropped: an operator who believes they allowed a host and did not is
 * the failure this guards against.
 */
export const parseEgressAllowlist = (
  raw: string | null | undefined
): EgressAllowlist => {
  const allowlist: EgressAllowlist = { hosts: [], cidrs: [] };
  for (const part of (raw ?? '').split(',')) {
    const entry = part.trim();
    if (entry === '') continue;
    if (entry.includes('/')) allowlist.cidrs.push(parseCidrEntry(entry));
    else allowlist.hosts.push(parseHostEntry(entry));
  }
  return allowlist;
};

/** Whether a resolved address may be dialled: public, or in a listed CIDR. */
export const isAddressAllowed = (args: {
  address: string;
  allowlist?: EgressAllowlist;
}): boolean => {
  const bytes = toBytes(args.address);
  if (!bytes) return false;
  if (isPublicAddress(args.address)) return true;
  return (args.allowlist ?? EMPTY_ALLOWLIST).cidrs.some((cidr) => {
    return inCidr({ bytes, cidr });
  });
};

/** `port` undefined matches only entries that name no port. */
export const matchesHostEntry = (args: {
  hostname: string;
  port: number | undefined;
  allowlist: EgressAllowlist;
}): boolean => {
  return args.allowlist.hosts.some((entry) => {
    if (entry.port !== undefined && entry.port !== args.port) return false;
    return entry.wildcard
      ? args.hostname.endsWith(entry.host)
      : args.hostname === entry.host;
  });
};
