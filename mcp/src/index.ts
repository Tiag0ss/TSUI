import { serveStdio } from '@modelcontextprotocol/server/stdio';
import { createServer } from './server';

void serveStdio(createServer);
console.error('TSUI MCP server running on stdio');
