import { spawn } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const child = spawn(process.execPath, [join(root, 'dist/index.js')], {
  stdio: ['pipe', 'pipe', 'pipe'],
});

let buffer = '';
const pending = new Map();

child.stdout.setEncoding('utf8');
child.stdout.on('data', (chunk) => {
  buffer += chunk;
  const lines = buffer.split('\n');
  buffer = lines.pop() ?? '';
  for (const line of lines) {
    if (!line.trim()) continue;
    const message = JSON.parse(line);
    if (message.id != null && pending.has(message.id)) {
      pending.get(message.id)(message);
      pending.delete(message.id);
    }
  }
});

child.stderr.setEncoding('utf8');
child.stderr.on('data', (chunk) => {
  process.stderr.write(chunk);
});

function send(message) {
  child.stdin.write(`${JSON.stringify(message)}\n`);
}

function request(id, method, params) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`Timed out waiting for ${method}`)), 8000);
    pending.set(id, (message) => {
      clearTimeout(timer);
      resolve(message);
    });
    send({ jsonrpc: '2.0', id, method, params });
  });
}

try {
  const initialized = await request(1, 'initialize', {
    protocolVersion: '2025-03-26',
    capabilities: {},
    clientInfo: { name: 'tsui-mcp-smoke', version: '0.1.0' },
  });
  if (!initialized.result?.serverInfo?.name) {
    throw new Error(`Initialize failed: ${JSON.stringify(initialized)}`);
  }

  send({ jsonrpc: '2.0', method: 'notifications/initialized' });

  const listed = await request(2, 'tools/list', {});
  const tools = listed.result?.tools?.map((tool) => tool.name) ?? [];
  for (const name of ['list_components', 'search_docs', 'get_component_docs', 'get_guidelines']) {
    if (!tools.includes(name)) throw new Error(`Missing tool ${name}`);
  }

  const docs = await request(3, 'tools/call', {
    name: 'get_component_docs',
    arguments: { name: 'Button' },
  });
  const text = docs.result?.content?.[0]?.text ?? '';
  if (!text.includes('Primary action control')) {
    throw new Error(`Unexpected Button docs: ${text.slice(0, 200)}`);
  }

  console.error(`Smoke OK: ${initialized.result.serverInfo.name} ${initialized.result.serverInfo.version}`);
  console.error(`Tools: ${tools.join(', ')}`);
} finally {
  child.kill();
}
