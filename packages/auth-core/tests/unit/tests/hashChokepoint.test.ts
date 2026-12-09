import fs from 'node:fs';
import path from 'node:path';

const SRC = path.resolve(__dirname, '../../../src');

const CHOKEPOINT = path.join(SRC, 'hash.ts');

const FORBIDDEN = [/createHash\(\s*['"]sha256['"]/, /\btimingSafeEqual\b/];

const sourceFiles = (dir: string): string[] => {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      return sourceFiles(full);
    }
    return full.endsWith('.ts') ? [full] : [];
  });
};

test('only hash.ts hashes with sha256 or compares in constant time', () => {
  const offenders = sourceFiles(SRC)
    .filter((file) => {
      return file !== CHOKEPOINT;
    })
    .filter((file) => {
      const source = fs.readFileSync(file, 'utf8');
      return FORBIDDEN.some((pattern) => {
        return pattern.test(source);
      });
    })
    .map((file) => {
      return path.relative(SRC, file);
    });

  expect(offenders).toEqual([]);
});

test('the chokepoint itself is what the patterns match', () => {
  const source = fs.readFileSync(CHOKEPOINT, 'utf8');
  for (const pattern of FORBIDDEN) {
    expect(pattern.test(source)).toBe(true);
  }
});
