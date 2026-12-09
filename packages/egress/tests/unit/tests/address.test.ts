import { isNonPublicHostName, isPublicAddress } from 'src/index';

describe('isPublicAddress', () => {
  test.each([
    ['8.8.8.8', true],
    ['93.184.215.14', true],
    ['172.32.0.1', true],
    ['100.128.0.1', true],
    ['198.20.0.1', true],
    ['10.0.0.1', false],
    ['10.255.255.255', false],
    ['172.16.0.1', false],
    ['172.31.255.255', false],
    ['192.168.1.1', false],
    ['127.0.0.1', false],
    ['0.0.0.0', false],
    ['169.254.169.254', false],
    ['169.254.170.2', false],
    ['100.64.0.1', false],
    ['100.100.100.200', false],
    ['192.0.0.8', false],
    ['198.18.0.1', false],
    ['198.19.255.255', false],
    ['224.0.0.1', false],
    ['255.255.255.255', false],
  ])('classifies IPv4 %s as public=%s', (address, expected) => {
    expect(isPublicAddress(address)).toBe(expected);
  });

  test.each([
    ['192.0.2.1', 'TEST-NET-1'],
    ['198.51.100.7', 'TEST-NET-2'],
    ['203.0.113.9', 'TEST-NET-3'],
  ])('refuses the documentation address %s (%s)', (address) => {
    expect(isPublicAddress(address)).toBe(false);
  });

  test.each([
    ['2606:4700:4700::1111', true],
    ['2606:4700::1111', true],
    ['2001:4860:4860::8888', true],
    ['::1', false],
    ['::', false],
    ['fe80::1', false],
    ['fd00:ec2::254', false],
    ['fd00::1', false],
    ['fc00::1', false],
    ['ff02::1', false],
  ])('classifies IPv6 %s as public=%s', (address, expected) => {
    expect(isPublicAddress(address)).toBe(expected);
  });

  test.each([
    ['2001::1', 'Teredo'],
    ['2001:0:4136:e378:8000:63bf:3fff:fdd2', 'Teredo'],
    ['2001:db8::1', 'documentation'],
    ['2001:db8:ffff::1', 'documentation'],
    ['fec0::1', 'site-local'],
    ['feff::1', 'site-local'],
    ['100::1', 'discard-only'],
    ['100::ffff:ffff:ffff:ffff', 'discard-only'],
  ])('refuses %s (%s)', (address) => {
    expect(isPublicAddress(address)).toBe(false);
  });

  test('keeps the neighbours of the merged ranges public', () => {
    expect(isPublicAddress('100:0:0:1::1')).toBe(true);
    expect(isPublicAddress('2001:1::1')).toBe(true);
    expect(isPublicAddress('2001:4860::1')).toBe(true);
    expect(isPublicAddress('2001:db9::1')).toBe(true);
  });

  test('unwraps an IPv4-mapped IPv6 address and classifies the IPv4', () => {
    expect(isPublicAddress('::ffff:8.8.8.8')).toBe(true);
    expect(isPublicAddress('::ffff:10.0.0.1')).toBe(false);
    expect(isPublicAddress('::ffff:169.254.169.254')).toBe(false);
    expect(isPublicAddress('::ffff:127.0.0.1')).toBe(false);
    expect(isPublicAddress('::ffff:7f00:1')).toBe(false);
    expect(isPublicAddress('::ffff:203.0.113.1')).toBe(false);
  });

  test('unwraps a NAT64-embedded IPv4 address', () => {
    expect(isPublicAddress('64:ff9b::a9fe:a9fe')).toBe(false);
    expect(isPublicAddress('64:ff9b::7f00:1')).toBe(false);
    expect(isPublicAddress('64:ff9b::10.0.0.1')).toBe(false);
    expect(isPublicAddress('64:ff9b::808:808')).toBe(true);
    expect(isPublicAddress('64:ff9b::8.8.8.8')).toBe(true);
  });

  test.each([
    '::127.0.0.1',
    '::a9fe:a9fe',
    '::8.8.8.8',
    '2002:7f00:1::',
    '2002:a9fe:a9fe::1',
    '2002:808:808::1',
    '64:ff9b:1::a9fe:a9fe',
    '64:ff9b:1::808:808',
  ])(
    'refuses %s: IPv4-compatible, 6to4 and local-use NAT64 are not public',
    (address) => {
      expect(isPublicAddress(address)).toBe(false);
    }
  );

  test.each([
    'not-an-ip',
    '',
    '1.2.3',
    '1.2.3.4.5',
    '256.1.1.1',
    '1.2.3.-1',
    '1:2:3',
    '1:2:3:4:5:6:7:8:9',
    '::1::2',
    'gggg::1',
    '::ffff:1.2.3.4.5',
    '::ffff:1.2.3.4:9',
    '::12345',
    '1:2:3:4:5:6:7::8',
    '[::1]',
    'fe80::1%eth0',
  ])('treats the malformed address %s as non-public', (address) => {
    expect(isPublicAddress(address)).toBe(false);
  });
});

describe('isNonPublicHostName', () => {
  test.each([
    'localhost',
    'LOCALHOST',
    'api.localhost',
    'printer.local',
    'metadata.google.internal',
    'billing.svc.internal',
  ])('%s is a local name', (host) => {
    expect(isNonPublicHostName(host)).toBe(true);
  });

  test.each([
    'example.com',
    'localhost.example.com',
    'local',
    'internal',
    'evil-localhost',
    'internal.example.com',
  ])('%s is not a local name', (host) => {
    expect(isNonPublicHostName(host)).toBe(false);
  });
});
