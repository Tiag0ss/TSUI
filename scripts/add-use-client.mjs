import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const banner = '"use client";\n';

for (const file of readdirSync(dist)) {
  if (!file.endsWith('.js') && !file.endsWith('.cjs')) continue;
  const path = join(dist, file);
  const source = readFileSync(path, 'utf8');
  if (source.startsWith('"use client"') || source.startsWith("'use client'")) continue;
  writeFileSync(path, banner + source);
}
