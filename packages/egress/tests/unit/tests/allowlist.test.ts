import { isAddressAllowed, parseEgressAllowlist } from 'src/index';

describe('parseEgressAllowlist', () => {
  test('an unset or empty value allows nothing beyond public addresses', () => {
    expect(parseEgressAllowlist(undefined)).toEqual({ hosts: [], cidrs: [] });
    expect(parseEgressAllowlist('   ')).toEqual({ hosts: [], cidrs: [] });
    expect(parseEgressAllowlist(' , ,')).toEqual({ hosts: [], cidrs: [] });
  });

  test('parses hosts, host:port pairs and wildcards, trimming whitespace', () => {
    const allowlist = parseEgressAllowlist(
      ' server:5047 , ollama , *.internal.acme.com '
    );
    expect(allowlist.hosts).toEqual([
      { host: 'server', port: 5047, wildcard: false },
      { host: 'ollama', wildcard: false },
      { host: '.internal.acme.com', wildcard: true },
    ]);
  });

  test('lowercases hostnames so matching is case-insensitive', () => {
    expect(parseEgressAllowlist('Billing.SVC.Cluster.Local').hosts).toEqual([
      { host: 'billing.svc.cluster.local', wildcard: false },
    ]);
  });

  test('parses a bracketed IPv6 host with and without a port', () => {
    expect(parseEgressAllowlist('[::1]:8080,[fd00::1]').hosts).toEqual([
      { host: '::1', port: 8080, wildcard: false },
      { host: 'fd00::1', wildcard: false },
    ]);
  });

  test('parses a bare IPv6 literal without splitting a port off it', () => {
    expect(parseEgressAllowlist('fd00::1').hosts).toEqual([
      { host: 'fd00::1', wildcard: false },
    ]);
  });

  test('parses IPv4 and IPv6 CIDRs', () => {
    const allowlist = parseEgressAllowlist('10.42.0.0/16,fd12:3456::/32');
    expect(allowlist.cidrs).toHaveLength(2);
    expect(allowlist.cidrs[0]?.bits).toBe(16);
    expect(allowlist.cidrs[1]?.bits).toBe(32);
  });

  test.each([
    '10.42.0.0/33',
    '10.42.0.0/-1',
    '10.42.0.0/abc',
    '10.42.0.0/8/8',
    '/8',
    'nonsense/8',
    'fd00::/129',
    'not an entry',
    ':5047',
    'server:notaport',
    'server:0',
    'server:70000',
    '[not-an-address]:8080',
    '[::1]:0',
    '[::1',
    '*',
    '*example.com',
  ])('rejects the malformed entry %s with a TypeError', (entry) => {
    expect(() => {
      return parseEgressAllowlist(entry);
    }).toThrow(TypeError);
    expect(() => {
      return parseEgressAllowlist(entry);
    }).toThrow(/egress allowlist entry/);
  });
});

describe('isAddressAllowed', () => {
  const allowlist = parseEgressAllowlist('10.42.0.0/16,fd12:3456::/32');

  test('a public address is allowed with an empty allowlist', () => {
    expect(
      isAddressAllowed({
        address: '8.8.8.8',
        allowlist: parseEgressAllowlist(undefined),
      })
    ).toBe(true);
  });

  test('a public address is allowed with no allowlist at all', () => {
    expect(isAddressAllowed({ address: '8.8.8.8' })).toBe(true);
    expect(isAddressAllowed({ address: '10.0.0.1' })).toBe(false);
  });

  test('an internal address is allowed only inside a listed CIDR', () => {
    expect(isAddressAllowed({ address: '10.42.1.5', allowlist })).toBe(true);
    expect(isAddressAllowed({ address: '10.43.1.5', allowlist })).toBe(false);
    expect(isAddressAllowed({ address: 'fd12:3456::9', allowlist })).toBe(true);
    expect(isAddressAllowed({ address: 'fd12:9999::9', allowlist })).toBe(
      false
    );
  });

  test('a /0 CIDR allows the whole family', () => {
    const wide = parseEgressAllowlist('0.0.0.0/0');
    expect(isAddressAllowed({ address: '10.0.0.1', allowlist: wide })).toBe(
      true
    );
    expect(isAddressAllowed({ address: 'fd00::1', allowlist: wide })).toBe(
      false
    );
  });

  test('a CIDR with a partial last byte masks the remaining bits', () => {
    const narrow = parseEgressAllowlist('10.0.0.128/25');
    expect(isAddressAllowed({ address: '10.0.0.200', allowlist: narrow })).toBe(
      true
    );
    expect(isAddressAllowed({ address: '10.0.0.5', allowlist: narrow })).toBe(
      false
    );
  });

  test('an unparseable address is never allowed', () => {
    expect(isAddressAllowed({ address: 'nonsense', allowlist })).toBe(false);
  });
});
