import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const playgroundDir = dirname(fileURLToPath(import.meta.url));
const projectDir = resolve(playgroundDir, '..');
const TEMPLATE_IDS = ['shop', 'dashboard', 'inbox', 'workspace'] as const;
const TEMPLATE_ID_SET = new Set<string>(TEMPLATE_IDS);

function prepareTemplateEntries() {
  for (const id of TEMPLATE_IDS) {
    const dir = resolve(playgroundDir, 'templates', id);
    mkdirSync(dir, { recursive: true });
    writeFileSync(resolve(dir, 'index.html'), readFileSync(resolve(projectDir, 'templates', id, 'index.html')));
    writeFileSync(resolve(dir, 'main.tsx'), `import '../../../templates/${id}/main';\n`);
  }
}

prepareTemplateEntries();

function templatesPlugin(): Plugin {
  return {
    name: 'tsui-templates',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const raw = req.url ?? '';
        const path = raw.split('?')[0] ?? '';
        const match = path.match(/^\/templates\/([^/]+)(\/.*)?$/);
        if (!match || !TEMPLATE_ID_SET.has(match[1])) {
          next();
          return;
        }
        const query = raw.includes('?') ? raw.slice(raw.indexOf('?')) : '';
        if (!match[2]) {
          res.statusCode = 302;
          res.setHeader('Location', `/templates/${match[1]}/${query}`);
          res.end();
          return;
        }
        const rest = match[2] === '/' || match[2] === '/index.html' ? '/index.html' : match[2];
        if (rest === '/index.html') {
          try {
            const file = resolve(projectDir, 'templates', match[1], 'index.html');
            const html = await server.transformIndexHtml(path.endsWith('/') ? path : `${path}/`, readFileSync(file, 'utf8'));
            res.statusCode = 200;
            res.setHeader('Content-Type', 'text/html');
            res.end(html);
          } catch (error) {
            next(error);
          }
          return;
        }
        req.url = `/@fs${resolve(projectDir, 'templates', match[1])}${rest}${query}`;
        next();
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        const raw = req.url ?? '';
        const path = raw.split('?')[0] ?? '';
        const match = path.match(/^(.*\/)?templates\/([^/]+)$/);
        if (!match || !TEMPLATE_ID_SET.has(match[2])) {
          next();
          return;
        }
        const query = raw.includes('?') ? raw.slice(raw.indexOf('?')) : '';
        res.statusCode = 302;
        res.setHeader('Location', `${path}/${query}`);
        res.end();
      });
    },
  };
}

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, projectDir, '');
  const port = Number(process.env.PORT || env.PORT || 5177);
  const fallbackBase = command === 'serve' ? '/' : './';
  const base = process.env.PLAYGROUND_BASE || env.PLAYGROUND_BASE || fallbackBase;

  return {
    root: playgroundDir,
    envDir: projectDir,
    base,
    appType: 'mpa',
    plugins: [react(), templatesPlugin()],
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
      fs: { allow: [projectDir] },
    },
    preview: {
      host: '127.0.0.1',
      port,
      strictPort: true,
    },
    build: {
      outDir: 'dist',
      emptyOutDir: true,
      rollupOptions: {
        input: {
          main: resolve(playgroundDir, 'index.html'),
          shop: resolve(playgroundDir, 'templates/shop/index.html'),
          dashboard: resolve(playgroundDir, 'templates/dashboard/index.html'),
          inbox: resolve(playgroundDir, 'templates/inbox/index.html'),
          workspace: resolve(playgroundDir, 'templates/workspace/index.html'),
        },
      },
    },
  };
});
