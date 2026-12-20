import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CATALOG, DOC_GROUPS } from '../../playground/catalog';

const here = dirname(fileURLToPath(import.meta.url));
const library = JSON.parse(readFileSync(join(here, '../../package.json'), 'utf8')) as {
  name: string;
  version: string;
};

const outDir = join(here, '../data');
mkdirSync(outDir, { recursive: true });

const payload = {
  name: library.name,
  version: library.version,
  groups: [...DOC_GROUPS],
  entries: CATALOG,
};

writeFileSync(join(outDir, 'catalog.json'), `${JSON.stringify(payload, null, 2)}\n`);
console.error(`Exported ${CATALOG.length} docs entries to mcp/data/catalog.json`);
