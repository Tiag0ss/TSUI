import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const playgroundDir = dirname(fileURLToPath(import.meta.url));
const projectDir = resolve(playgroundDir, '..');

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, projectDir, '');
  const port = Number(process.env.PORT || env.PORT || 5177);

  return {
    root: playgroundDir,
    envDir: projectDir,
    plugins: [react()],
    resolve: {
      alias: [
        { find: '@tiag0ss/tsui/markdown', replacement: resolve(playgroundDir, '../src/markdown/index.ts') },
        { find: '@tiag0ss/tsui/kanban', replacement: resolve(playgroundDir, '../src/kanban/index.ts') },
        { find: '@tiag0ss/tsui/gantt', replacement: resolve(playgroundDir, '../src/gantt/index.ts') },
        { find: '@tiag0ss/tsui/timeline', replacement: resolve(playgroundDir, '../src/timeline/index.ts') },
        { find: /^@tiag0ss\/tsui$/, replacement: resolve(playgroundDir, '../src/index.ts') },
      ],
    },
    server: {
      host: '127.0.0.1',
      port,
      strictPort: true,
    },
    preview: {
      host: '127.0.0.1',
      port,
      strictPort: true,
    },
  };
});
