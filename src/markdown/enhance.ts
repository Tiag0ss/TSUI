import hljs from 'highlight.js/lib/core';
import javascript from 'highlight.js/lib/languages/javascript';
import typescript from 'highlight.js/lib/languages/typescript';
import json from 'highlight.js/lib/languages/json';
import xml from 'highlight.js/lib/languages/xml';
import css from 'highlight.js/lib/languages/css';
import bash from 'highlight.js/lib/languages/bash';
import python from 'highlight.js/lib/languages/python';
import sql from 'highlight.js/lib/languages/sql';
import markdownLang from 'highlight.js/lib/languages/markdown';
import yaml from 'highlight.js/lib/languages/yaml';
import plaintext from 'highlight.js/lib/languages/plaintext';
import katex from 'katex';
import { marked } from 'marked';

const LANGS: Array<[string, typeof javascript]> = [
  ['javascript', javascript],
  ['js', javascript],
  ['typescript', typescript],
  ['ts', typescript],
  ['json', json],
  ['html', xml],
  ['xml', xml],
  ['css', css],
  ['bash', bash],
  ['sh', bash],
  ['python', python],
  ['sql', sql],
  ['markdown', markdownLang],
  ['yaml', yaml],
  ['plaintext', plaintext],
];

let hljsReady = false;
function ensureHljs() {
  if (hljsReady) return;
  for (const [name, mod] of LANGS) {
    try {
      hljs.registerLanguage(name, mod);
    } catch {
      /* already registered */
    }
  }
  hljsReady = true;
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function escapeAttr(s: string): string {
  return escapeHtml(s).replace(/'/g, '&#39;');
}

function slugifyHeading(text: string): string {
  return (
    text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .slice(0, 80) || 'section'
  );
}

export function mapProtectedMd(md: string, transform: (chunk: string) => string): string {
  const slots: string[] = [];
  const stash = (raw: string) => {
    slots.push(raw);
    return `\u0000MD${slots.length - 1}\u0000`;
  };
  let out = md.replace(/```[\s\S]*?```/g, stash).replace(/`[^`\n]+`/g, stash);
  out = transform(out);
  return out.replace(/\u0000MD(\d+)\u0000/g, (_, i) => slots[Number(i)] ?? '');
}

const CALLOUT_TYPES: Record<string, string> = {
  note: 'Note',
  tip: 'Tip',
  info: 'Info',
  warning: 'Warning',
  caution: 'Caution',
  danger: 'Danger',
};

export function preprocessCallouts(md: string): string {
  const lines = (md || '').replace(/\r\n/g, '\n').split('\n');
  const out: string[] = [];
  let i = 0;
  while (i < lines.length) {
    const m = lines[i].match(/^>\s*\[!([A-Za-z]+)\]([+-])?\s*(.*)$/);
    if (!m) {
      out.push(lines[i]);
      i += 1;
      continue;
    }
    const typeKey = m[1].toLowerCase();
    const foldFlag = m[2] as '+' | '-' | undefined;
    const title = m[3].trim() || CALLOUT_TYPES[typeKey] || m[1];
    const bodyLines: string[] = [];
    i += 1;
    while (i < lines.length && /^>/.test(lines[i])) {
      bodyLines.push(lines[i].replace(/^>\s?/, ''));
      i += 1;
    }
    const bodyMd = bodyLines.join('\n').trim();
    let bodyHtml = '';
    if (bodyMd) {
      try {
        bodyHtml = marked.parse(bodyMd, { async: false, gfm: true, breaks: true }) as string;
      } catch {
        bodyHtml = `<p>${escapeHtml(bodyMd)}</p>`;
      }
    }
    const bodyBlock = bodyHtml ? `<div class="tsui-callout-body">${bodyHtml}</div>` : '';
    if (foldFlag) {
      const openAttr = foldFlag === '+' ? ' open' : '';
      out.push(
        `<details class="tsui-callout tsui-callout-${escapeAttr(typeKey)}" data-callout="${escapeAttr(typeKey)}"${openAttr}>` +
          `<summary class="tsui-callout-title">${escapeHtml(title)}</summary>${bodyBlock}</details>`
      );
    } else {
      out.push(
        `<aside class="tsui-callout tsui-callout-${escapeAttr(typeKey)}" data-callout="${escapeAttr(typeKey)}">` +
          `<p class="tsui-callout-title">${escapeHtml(title)}</p>${bodyBlock}</aside>`
      );
    }
    out.push('');
  }
  return out.join('\n');
}

export function preprocessFolds(md: string): string {
  const lines = (md || '').replace(/\r\n/g, '\n').split('\n');
  const out: string[] = [];
  let i = 0;
  while (i < lines.length) {
    const m = lines[i].match(/^:::fold([+-])?\s*(.*)$/);
    if (!m) {
      out.push(lines[i]);
      i += 1;
      continue;
    }
    const title = m[2].trim() || 'Section';
    const bodyLines: string[] = [];
    i += 1;
    while (i < lines.length && !/^:::\s*$/.test(lines[i])) {
      bodyLines.push(lines[i]);
      i += 1;
    }
    if (i < lines.length) i += 1;
    const bodyMd = bodyLines.join('\n').trim();
    let bodyHtml = '';
    if (bodyMd) {
      try {
        bodyHtml = marked.parse(bodyMd, { async: false, gfm: true, breaks: true }) as string;
      } catch {
        bodyHtml = `<p>${escapeHtml(bodyMd)}</p>`;
      }
    }
    const openAttr = m[1] === '-' ? '' : ' open';
    out.push(
      `<details class="tsui-fold"${openAttr}><summary class="tsui-fold-title">${escapeHtml(title)}</summary>` +
        (bodyHtml ? `<div class="tsui-fold-body">${bodyHtml}</div>` : '') +
        `</details>`
    );
  }
  return out.join('\n');
}

export function preprocessToc(md: string): string {
  const hasToc = /^(\[\[toc\]\]|\[toc\])\s*$/im.test(md);
  if (!hasToc) return md;
  const headings: Array<{ level: number; text: string; id: string }> = [];
  const used = new Map<string, number>();
  mapProtectedMd(md, (chunk) => {
    for (const line of chunk.split('\n')) {
      const hm = line.match(/^(#{1,6})\s+(.+?)\s*#*\s*$/);
      if (!hm) continue;
      const text = hm[2].replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*_`~]/g, '').trim();
      let id = slugifyHeading(text);
      const n = (used.get(id) || 0) + 1;
      used.set(id, n);
      if (n > 1) id = `${id}-${n}`;
      headings.push({ level: hm[1].length, text, id });
    }
    return chunk;
  });
  if (!headings.length) return md.replace(/^(\[\[toc\]\]|\[toc\])\s*$/gim, '');
  const items = headings
    .map(
      (h) =>
        `<li class="tsui-toc-item tsui-toc-depth-${Math.max(0, h.level - 1)}"><a class="tsui-toc-link" href="#${escapeAttr(h.id)}">${escapeHtml(h.text)}</a></li>`
    )
    .join('');
  const tocHtml = `\n\n<nav class="tsui-toc" aria-label="Table of contents"><p class="tsui-toc-title">Contents</p><ul class="tsui-toc-list">${items}</ul></nav>\n\n`;
  return md.replace(/^(\[\[toc\]\]|\[toc\])\s*$/gim, tocHtml);
}

export function preprocessFootnotes(md: string): string {
  return mapProtectedMd(md || '', (chunk) => {
    const defs = new Map<string, string>();
    let body = chunk.replace(/^\[\^([^\]]+)\]:\s*(.+)$/gm, (_m, id: string, text: string) => {
      defs.set(String(id).trim(), text.trim());
      return '';
    });
    if (!defs.size) return chunk;
    const order: string[] = [];
    body = body.replace(/\[\^([^\]]+)\]/g, (_m, id: string) => {
      const key = String(id).trim();
      if (!defs.has(key)) return _m;
      if (!order.includes(key)) order.push(key);
      const n = order.indexOf(key) + 1;
      return `<sup class="tsui-fn-ref"><a href="#fn-${escapeAttr(key)}" id="fnref-${escapeAttr(key)}">${n}</a></sup>`;
    });
    const list = order
      .map((key, i) => {
        const text = defs.get(key) || '';
        return `<li id="fn-${escapeAttr(key)}">${i + 1}. ${escapeHtml(text)}</li>`;
      })
      .join('');
    return `${body.trimEnd()}\n\n<section class="tsui-footnotes" aria-label="Footnotes"><ol>${list}</ol></section>`;
  });
}

export function preprocessMath(md: string): string {
  return mapProtectedMd(md || '', (chunk) => {
    let next = chunk.replace(/\$\$([\s\S]+?)\$\$/g, (_m, expr: string) => {
      try {
        const html = katex.renderToString(expr.trim(), {
          displayMode: true,
          throwOnError: false,
          output: 'html',
        });
        return `\n\n<div class="tsui-math-display">${html}</div>\n\n`;
      } catch {
        return `\n\n<pre>${escapeHtml(expr)}</pre>\n\n`;
      }
    });
    next = next.replace(/(^|[^\\])\$([^\n$]+?)\$/g, (_m, lead: string, expr: string) => {
      try {
        const html = katex.renderToString(expr.trim(), {
          displayMode: false,
          throwOnError: false,
          output: 'html',
        });
        return `${lead}<span class="tsui-math-inline">${html}</span>`;
      } catch {
        return `${lead}<code>${escapeHtml(expr)}</code>`;
      }
    });
    return next;
  });
}

export function markTaskListItems(html: string): string {
  return (html || '').replace(
    /<li(\b[^>]*)>((?:\s|<p\b[^>]*>)*)(<input\b[^>]*\btype\s*=\s*["']checkbox["'][^>]*>)/gi,
    (_m, liAttrs: string, prefix: string, input: string) => {
      let attrs = String(liAttrs || '');
      if (!/\btask-list-item\b/.test(attrs)) {
        attrs = /\bclass\s*=\s*"/.test(attrs)
          ? attrs.replace(/\bclass\s*=\s*"/i, 'class="task-list-item ')
          : ` class="task-list-item"${attrs}`;
      }
      return `<li${attrs}>${prefix}${input}`;
    }
  );
}

export function applyHeadingIds(html: string): string {
  const used = new Map<string, number>();
  return html.replace(/<(h[1-6])(\b[^>]*)>([\s\S]*?)<\/\1>/gi, (_m, tag: string, attrs: string, inner: string) => {
    if (/\sid\s*=/.test(attrs)) return `<${tag}${attrs}>${inner}</${tag}>`;
    const text = inner.replace(/<[^>]+>/g, '').trim();
    let id = slugifyHeading(text);
    const n = (used.get(id) || 0) + 1;
    used.set(id, n);
    if (n > 1) id = `${id}-${n}`;
    return `<${tag}${attrs} id="${escapeAttr(id)}">${inner}</${tag}>`;
  });
}

export function highlightCodeBlocks(html: string): string {
  ensureHljs();
  return html.replace(
    /<pre(\b[^>]*)><code(\b[^>]*\bclass="[^"]*\blanguage-([^"\s]+)[^"]*"[^>]*)>([\s\S]*?)<\/code><\/pre>/gi,
    (_m, preAttrs: string, codeAttrs: string, langRaw: string, codeHtml: string) => {
      const lang = String(langRaw || '').toLowerCase().trim();
      if (lang === 'mermaid' || lang.startsWith('mermaid')) {
        return `<pre class="tsui-mermaid-source"><code class="language-mermaid">${codeHtml}</code></pre>`;
      }
      const text = codeHtml
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&amp;/g, '&')
        .replace(/&quot;/g, '"');
      try {
        const result = hljs.getLanguage(lang)
          ? hljs.highlight(text, { language: lang, ignoreIllegals: true })
          : hljs.highlightAuto(text);
        return `<pre class="hljs"><code class="language-${escapeAttr(lang)} hljs">${result.value}</code></pre>`;
      } catch {
        return `<pre${preAttrs}><code${codeAttrs}>${codeHtml}</code></pre>`;
      }
    }
  );
}

export function wrapMarkdownTables(html: string): string {
  return (html || '').replace(/<table\b[\s\S]*?<\/table>/gi, (table) => `<div class="tsui-table-wrap">${table}</div>`);
}

export function preprocessMarkdownExtras(md: string): string {
  let out = md || '';
  out = preprocessToc(out);
  out = preprocessCallouts(out);
  out = preprocessFootnotes(out);
  out = preprocessMath(out);
  out = preprocessFolds(out);
  return out;
}

export function postprocessMarkdownHtml(html: string): string {
  let out = html || '';
  out = markTaskListItems(out);
  out = applyHeadingIds(out);
  out = highlightCodeBlocks(out);
  out = wrapMarkdownTables(out);
  return out;
}
