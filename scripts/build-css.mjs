import { copyFileSync, mkdirSync, readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
mkdirSync(dist, { recursive: true });

const parts = [
  'src/styles/tokens.css',
  'src/styles/palettes.css',
  'src/styles/base.css',
  'src/styles/components.css',
  'src/styles/extras.css',
  'src/styles/widgets.css',
  'src/styles/advanced.css',
  'src/styles/markdown.css',
  'src/styles/rtl.css',
];

let css = parts.map((rel) => readFileSync(join(root, rel), 'utf8')).join('\n\n');

const hljs = join(root, 'node_modules/highlight.js/styles/github-dark.css');
if (existsSync(hljs)) {
  css += `\n\n/* highlight.js */\n${readFileSync(hljs, 'utf8')}`;
}

const katexCssPath = join(root, 'node_modules/katex/dist/katex.min.css');
const katexFonts = join(root, 'node_modules/katex/dist/fonts');
if (existsSync(katexCssPath)) {
  let katexCss = readFileSync(katexCssPath, 'utf8');
  katexCss = katexCss.replace(/url\((['"]?)fonts\//g, 'url($1./fonts/');
  css += `\n\n/* katex */\n${katexCss}`;
  if (existsSync(katexFonts)) {
    const destFonts = join(dist, 'fonts');
    mkdirSync(destFonts, { recursive: true });
    for (const file of readdirSync(katexFonts)) {
      copyFileSync(join(katexFonts, file), join(destFonts, file));
    }
  }
}

writeFileSync(join(dist, 'styles.css'), css);
