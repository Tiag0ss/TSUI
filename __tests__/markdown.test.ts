import { describe, expect, it } from 'vitest';
import { withElkConfig } from '../src/markdown/mermaidTheme';
import { renderMarkdown } from '../src/markdown/renderMarkdown';

describe('renderMarkdown', () => {
  it('renders GFM headings, emphasis, and tables', () => {
    const html = renderMarkdown('# Title\n\n**bold**\n\n| A | B |\n| --- | --- |\n| 1 | 2 |');
    expect(html).toContain('<h1');
    expect(html).toContain('Title');
    expect(html).toContain('<strong>bold</strong>');
    expect(html).toContain('tsui-table-wrap');
  });

  it('renders callouts', () => {
    const html = renderMarkdown('> [!WARNING]\n> Watch this');
    expect(html).toContain('tsui-callout');
    expect(html).toContain('tsui-callout-warning');
    expect(html).toContain('Watch this');
  });

  it('renders visual task lists', () => {
    const html = renderMarkdown('- [ ] open\n- [x] done');
    expect(html).toContain('task-list-item');
    expect(html).toContain('type="checkbox"');
  });

  it('splits frontmatter from the body', () => {
    const html = renderMarkdown('---\ntitle: Playground note\nstatus: draft\n---\n\n# Body');
    expect(html).toContain('tsui-frontmatter');
    expect(html).toContain('Playground note');
    expect(html).toContain('<h1');
    expect(html).not.toContain('title: Playground note<br>');
  });

  it('sanitizes script tags', () => {
    const html = renderMarkdown('Hello <script>alert(1)</script>');
    expect(html).not.toContain('<script>');
    expect(html).toContain('Hello');
  });

  it('asks Mermaid diagrams to use ELK layout', () => {
    expect(withElkConfig('graph TD\n  A --> B')).toContain('layout: elk');
    expect(withElkConfig('---\ntitle: Flow\n---\ngraph TD\n  A --> B')).toContain('layout: elk');
    expect(withElkConfig('---\nconfig:\n  layout: elk\n---\ngraph TD\n  A --> B')).toBe(
      '---\nconfig:\n  layout: elk\n---\ngraph TD\n  A --> B'
    );
  });
});
