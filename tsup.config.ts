import { defineConfig } from 'tsup';

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    markdown: 'src/markdown/index.ts',
    kanban: 'src/kanban/index.ts',
    gantt: 'src/gantt/index.ts',
    timeline: 'src/timeline/index.ts',
  },
  format: ['esm', 'cjs'],
  dts: true,
  sourcemap: true,
  clean: true,
  splitting: false,
  treeshake: true,
  external: [
    'react',
    'react-dom',
    'react/jsx-runtime',
    'marked',
    'sanitize-html',
    'katex',
    'mermaid',
    '@mermaid-js/layout-elk',
    'elkjs',
    'lucide-react',
    /^highlight\.js(\/.*)?$/,
  ],
});
