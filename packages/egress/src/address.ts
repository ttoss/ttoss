/**
 * The parsers here, not `node:net`'s `isIP`, are the validator: this feeds a
 * security decision, so the code that decides is the code that rejects, and
 * every malformed shape stays reachable from a test.
 */

export type EgressCidr = {
  bytes: Uint8Array;
  bits: number;
};

const ipv4ToBytes = (address: string): Uint8Array | null => {
  const parts = address.split('.');
  if (parts.length !== 4) return null;
  const bytes = new Uint8Array(4);
  for (let i = 0; i < 4; i += 1) {
    const part = parts[i] as string;
    if (!/^\d{1,3}$/.test(part)) return null;
    const value = Number(part);
    if (value > 255) return null;
    bytes[i] = value;
  }
  return bytes;
};

const expandGroups = (section: string): number[] | null => {
  if (section === '') return [];
  const groups: number[] = [];
  const pieces = section.split(':');
  for (let i = 0; i < pieces.length; i += 1) {
    const piece = pieces[i] as string;
    // A trailing dotted quad ("::ffff:1.2.3.4") fills the last two groups.
    if (piece.includes('.')) {
      if (i !== pieces.length - 1) return null;
      const v4 = ipv4ToBytes(piece);
      if (!v4) return null;
      groups.push(((v4[0] as number) << 8) | (v4[1] as number));
      groups.push(((v4[2] as number) << 8) | (v4[3] as number));
      continue;
    }
    if (!/^[0-9a-f]{1,4}$/i.test(piece)) return null;
    groups.push(Number.parseInt(piece, 16));
  }
  return groups;
};

const ipv6ToBytes = (address: string): Uint8Array | null => {
  let head = address;
  let tail = '';
  const doubleColon = address.indexOf('::');
  if (doubleColon !== -1) {
    head = address.slice(0, doubleColon);
    tail = address.slice(doubleColon + 2);
    if (tail.includes('::')) return null;
  }

  const headGroups = expandGroups(head);
  const tailGroups = expandGroups(tail);
  if (!headGroups || !tailGroups) return null;

  const total = headGroups.length + tailGroups.length;
  if (doubleColon === -1 ? total !== 8 : total > 7) return null;

  const groups = [
    ...headGroups,
    ...new Array<number>(8 - total).fill(0),
    ...tailGroups,
  ];
  const bytes = new Uint8Array(16);
  for (const [index, group] of groups.entries()) {
    bytes[index * 2] = (group >> 8) & 0xff;
    bytes[index * 2 + 1] = group & 0xff;
  }
  return bytes;
};

/** A literal address as bytes (4 or 16), or `null` when it is not one. */
export const toBytes = (address: string): Uint8Array | null => {
  return address.includes(':') ? ipv6ToBytes(address) : ipv4ToBytes(address);
};

export const inCidr = (args: {
  bytes: Uint8Array;
  cidr: EgressCidr;
}): boolean => {
  const { bytes, cidr } = args;
  if (bytes.length !== cidr.bytes.length) return false;
  const fullBytes = Math.floor(cidr.bits / 8);
  for (let i = 0; i < fullBytes; i += 1) {
    if (bytes[i] !== cidr.bytes[i]) return false;
  }
  const remainingBits = cidr.bits % 8;
  if (remainingBits === 0) return true;
  const mask = (0xff << (8 - remainingBits)) & 0xff;
  return (
    ((bytes[fullBytes] as number) & mask) ===
    ((cidr.bytes[fullBytes] as number) & mask)
  );
};

const cidr = (notation: string): EgressCidr => {
  const [address, prefix] = notation.split('/');
  return {
    bytes: toBytes(address as string) as Uint8Array,
    bits: Number(prefix),
  };
};

/**
 * Not publicly routable. Link-local holds every cloud metadata service
 * (`169.254.169.254`, ECS `169.254.170.2`, EKS `169.254.170.23`): the range
 * stays correct where a list of addresses would age.
 */
export const NON_PUBLIC_IPV4 = [
  '0.0.0.0/8',
  '10.0.0.0/8',
  '100.64.0.0/10',
  '127.0.0.0/8',
  '169.254.0.0/16',
  '172.16.0.0/12',
  '192.0.0.0/24',
  '192.0.2.0/24',
  '192.168.0.0/16',
  '198.18.0.0/15',
  '198.51.100.0/24',
  '203.0.113.0/24',
  '224.0.0.0/4',
  '240.0.0.0/4',
] as const;

/**
 * `::/96` (unspecified, loopback, IPv4-compatible), Teredo, 6to4 and
 * local-use NAT64 embed an address that is refused whole, not unwrapped.
 */
export const NON_PUBLIC_IPV6 = [
  '::/96',
  '100::/64',
  '2001::/32',
  '2001:db8::/32',
  '2002::/16',
  '64:ff9b:1::/48',
  'fc00::/7',
  'fe80::/10',
  'fec0::/10',
  'ff00::/8',
] as const;

const V4_RANGES = NON_PUBLIC_IPV4.map(cidr);
const V6_RANGES = NON_PUBLIC_IPV6.map(cidr);

/** Embed an IPv4 address in their last 32 bits; the embedded one decides. */
const V4_WRAPPERS = ['::ffff:0:0/96', '64:ff9b::/96'].map(cidr);

const outside = (args: {
  bytes: Uint8Array;
  ranges: EgressCidr[];
}): boolean => {
  return args.ranges.every((range) => {
    return !inCidr({ bytes: args.bytes, cidr: range });
  });
};

/** Whether `address` is a publicly routable literal; anything else is not. */
export const isPublicAddress = (address: string): boolean => {
  const bytes = toBytes(address);
  if (!bytes) return false;
  if (bytes.length === 4) return outside({ bytes, ranges: V4_RANGES });
  const wrapped = V4_WRAPPERS.some((wrapper) => {
    return inCidr({ bytes, cidr: wrapper });
  });
  if (wrapped) return outside({ bytes: bytes.slice(12), ranges: V4_RANGES });
  return outside({ bytes, ranges: V6_RANGES });
};

/** Names that only resolve on a local network or a provider's own. */
export const isNonPublicHostName = (hostname: string): boolean => {
  const host = hostname.toLowerCase();
  return (
    host === 'localhost' ||
    host.endsWith('.localhost') ||
    host.endsWith('.local') ||
    host.endsWith('.internal')
  );
};
