// Copies the logos that profile.config.json uses from a Simple Icons package into icons/simple-icons.json.
//
//   npm pack simple-icons@<version>            # downloads the tarball only: no install, no scripts
//   tar -xzf simple-icons-<version>.tgz -C <dir>
//   node scripts/vendor-icons.mjs <dir>/package
//
// Only the icons in use are copied, so build-profile.mjs keeps working with no dependency and no network.
// Simple Icons are CC0-1.0; the logos themselves remain trademarks of their owners (see the package's DISCLAIMER.md).

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const pkgDir = process.argv[2];
if (!pkgDir) {
  console.error('Usage: node scripts/vendor-icons.mjs <path to the extracted simple-icons package>');
  process.exit(1);
}

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const cfg = JSON.parse(readFileSync(join(ROOT, 'profile.config.json'), 'utf8'));
const pkg = JSON.parse(readFileSync(join(pkgDir, 'package.json'), 'utf8'));
const meta = JSON.parse(readFileSync(join(pkgDir, 'data', 'simple-icons.json'), 'utf8'));
const bySlug = new Map(meta.map((icon) => [icon.slug, icon]));

const slugs = [...new Set(cfg.stack.flatMap((g) => g.items).map((item) => item.icon).filter(Boolean))].sort();
const icons = {};
for (const slug of slugs) {
  const info = bySlug.get(slug);
  if (!info) throw new Error(`"${slug}" is not in simple-icons ${pkg.version}`);
  const svg = readFileSync(join(pkgDir, 'icons', `${slug}.svg`), 'utf8');
  const path = svg.match(/<path d="([^"]+)"/)?.[1];
  if (!path || !/^[MmLlHhVvCcSsQqTtAaZz0-9.,\s-]+$/.test(path)) throw new Error(`Unexpected SVG for "${slug}"`);
  icons[slug] = { title: info.title, hex: info.hex, path };
}

mkdirSync(join(ROOT, 'icons'), { recursive: true });
writeFileSync(
  join(ROOT, 'icons', 'simple-icons.json'),
  `${JSON.stringify({ source: `simple-icons@${pkg.version}`, license: pkg.license, note: 'Logos are trademarks of their respective owners.', icons }, null, 2)}\n`,
);
console.log(`icons/simple-icons.json: ${slugs.length} icons from simple-icons@${pkg.version}`);
