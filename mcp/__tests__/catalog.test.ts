import { describe, expect, it } from 'vitest';
import { catalog, getComponentDocs, listComponents, searchDocs } from '../src/catalog';
import { getGuidelines } from '../src/guidelines';

describe('TSUI MCP catalog', () => {
  it('exports the playground catalogue', () => {
    expect(catalog.name).toBe('@tiag0ss/tsui');
    expect(catalog.entries.length).toBeGreaterThan(100);
    expect(catalog.entries.some((entry) => entry.id === 'button')).toBe(true);
  });

  it('lists components by group', () => {
    const inputs = listComponents('Inputs');
    expect(inputs).toHaveLength(1);
    expect(inputs[0]?.components.some((entry) => entry.id === 'button')).toBe(true);
  });

  it('finds Button by export name and returns usage', () => {
    const results = searchDocs('Button');
    expect(results[0]?.id).toBe('button');
    expect(getComponentDocs('Button')).toContain('<Button>Primary</Button>');
    expect(getComponentDocs('button')).toContain("from '@tiag0ss/tsui'");
    expect(getComponentDocs('KanbanBoard')).toContain('onItemMove');
  });

  it('returns installation guidelines', () => {
    expect(getGuidelines('installation')).toContain("import '@tiag0ss/tsui/styles.css'");
    expect(getGuidelines('mcp')).toContain('npx -y @tiag0ss/tsui-mcp');
    expect(getComponentDocs('mcp')).toContain('@tiag0ss/tsui-mcp');
  });
});
