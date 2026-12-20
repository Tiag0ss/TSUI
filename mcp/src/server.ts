import { McpServer } from '@modelcontextprotocol/server';
import * as z from 'zod/v4';
import { catalog, getComponentDocs, listComponents, listGroups, searchDocs } from './catalog';
import { getGuidelines, GUIDELINE_TOPICS } from './guidelines';

function text(value: unknown) {
  return {
    content: [{ type: 'text' as const, text: typeof value === 'string' ? value : JSON.stringify(value, null, 2) }],
  };
}

function fail(error: unknown) {
  return {
    content: [{ type: 'text' as const, text: error instanceof Error ? error.message : String(error) }],
    isError: true,
  };
}

export function createServer() {
  const server = new McpServer({
    name: 'tsui',
    version: catalog.version,
  });

  server.registerTool(
    'list_components',
    {
      title: 'List TSUI components',
      description: 'List TSUI documentation pages, optionally filtered by group.',
      inputSchema: z.object({
        group: z.string().optional().describe('Optional group name, such as Inputs, Overlays, or Boards.'),
      }),
    },
    async ({ group }) => {
      try {
        return text({
          library: catalog.name,
          version: catalog.version,
          groups: listGroups(),
          components: listComponents(group),
        });
      } catch (error) {
        return fail(error);
      }
    }
  );

  server.registerTool(
    'search_docs',
    {
      title: 'Search TSUI docs',
      description: 'Search TSUI documentation by component name, id, group, summary, or import name.',
      inputSchema: z.object({
        query: z.string().min(1).describe('Search text, such as Button, filter toolbar, or KanbanBoard.'),
        limit: z.number().int().min(1).max(40).optional().describe('Maximum number of matches. Defaults to 12.'),
      }),
    },
    async ({ query, limit }) => text({ query, results: searchDocs(query, limit ?? 12) })
  );

  server.registerTool(
    'get_component_docs',
    {
      title: 'Get TSUI component docs',
      description: 'Return usage, props, notes, and the import path for one TSUI documentation page.',
      inputSchema: z.object({
        name: z.string().min(1).describe('Component id, title, or export name, such as button, Filter toolbar, or DateRangePicker.'),
      }),
    },
    async ({ name }) => {
      try {
        return text(getComponentDocs(name));
      } catch (error) {
        return fail(error);
      }
    }
  );

  server.registerTool(
    'get_guidelines',
    {
      title: 'Get TSUI guidelines',
      description: 'Return TSUI setup and usage guidelines for installation, theme, styles, labels, exports, Markdown, boards, or MCP.',
      inputSchema: z.object({
        topic: z
          .enum(['all', ...GUIDELINE_TOPICS])
          .optional()
          .describe('Guideline topic. Defaults to all.'),
      }),
    },
    async ({ topic }) => {
      try {
        return text(getGuidelines(topic ?? 'all'));
      } catch (error) {
        return fail(error);
      }
    }
  );

  return server;
}
