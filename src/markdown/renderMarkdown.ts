import { marked } from 'marked';
import { enhanceCodeCopyHtml } from './codeCopy';
import { postprocessMarkdownHtml, preprocessMarkdownExtras } from './enhance';
import { parseFrontmatter, renderFrontmatterHtml } from './frontmatter';
import { sanitizeMarkdownHtml } from './sanitize';

export type MarkdownRenderOptions = {
  preprocess?: (markdown: string) => string;
};

export function renderMarkdown(markdown: string, options?: MarkdownRenderOptions): string {
  try {
    const fm = parseFrontmatter(markdown || '');
    const props = fm.hasFrontmatter ? renderFrontmatterHtml(fm.data) : '';
    let body = preprocessMarkdownExtras(fm.body);
    if (options?.preprocess) body = options.preprocess(body);
    const html = marked.parse(body, { async: false, gfm: true, breaks: true }) as string;
    return sanitizeMarkdownHtml(props + enhanceCodeCopyHtml(postprocessMarkdownHtml(html)));
  } catch {
    return '<p class="tsui-md-error">Preview error</p>';
  }
}
