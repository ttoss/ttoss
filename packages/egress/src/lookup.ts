import { lookup as dnsLookup } from 'node:dns';
import type { LookupFunction } from 'node:net';

import { Agent } from 'undici';

import { isNonPublicHostName } from './address';
import {
  type EgressAllowlist,
  EMPTY_ALLOWLIST,
  isAddressAllowed,
  matchesHostEntry,
} from './allowlist';
import { EgressBlockedError } from './errors';

const refusedAtConnect = (args: {
  hostname: string;
  address?: string;
}): EgressBlockedError => {
  const what =
    args.address === undefined
      ? 'is a local name'
      : `resolved to ${args.address} at connect, which is not publicly routable`;
  return new EgressBlockedError({
    reason: 'non_public_address',
    message: `"${args.hostname}" ${what}. Add it to the egress allowlist to allow it.`,
    host: args.hostname,
    address: args.address,
  });
};

const unresolvedAtConnect = (hostname: string): EgressBlockedError => {
  return new EgressBlockedError({
    reason: 'unresolved',
    message: `"${hostname}" resolved to no address at connect.`,
    host: hostname,
  });
};

/**
 * `dns.lookup` failing with `EgressBlockedError` when any address is not
 * allowed. As a dispatcher's `connect.lookup` it checks the address the
 * socket dials, so a name re-pointed after a check (DNS rebinding) is refused.
 * The port is unknown here, so only host entries without one apply.
 */
export const createEgressLookup = (
  args: { allowlist?: EgressAllowlist } = {}
): LookupFunction => {
  const allowlist = args.allowlist ?? EMPTY_ALLOWLIST;
  return (hostname, options, callback) => {
    const host = hostname.toLowerCase();
    const listed = matchesHostEntry({
      hostname: host,
      port: undefined,
      allowlist,
    });
    if (!listed && isNonPublicHostName(host)) {
      callback(refusedAtConnect({ hostname }), '', 0);
      return;
    }
    dnsLookup(hostname, { ...options, all: true }, (error, addresses) => {
      if (error) {
        callback(error, '', 0);
        return;
      }
      const denied = listed
        ? undefined
        : addresses.find((entry) => {
            return !isAddressAllowed({ address: entry.address, allowlist });
          });
      const first = addresses[0];
      if (denied !== undefined) {
        callback(
          refusedAtConnect({ hostname, address: denied.address }),
          '',
          0
        );
        return;
      }
      if (first === undefined) {
        callback(unresolvedAtConnect(hostname), '', 0);
        return;
      }
      if (options.all) {
        callback(null, addresses);
        return;
      }
      callback(null, first.address, first.family);
    });
  };
};

/** An undici `Agent` whose every connection dials only allowed addresses. */
export const createEgressAgent = (
  args: { allowlist?: EgressAllowlist } = {}
): Agent => {
  return new Agent({ connect: { lookup: createEgressLookup(args) } });
};
