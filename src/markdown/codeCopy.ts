export function handleMarkdownCodeCopyClick(e: MouseEvent, root: HTMLElement): boolean {
  const btn = (e.target as HTMLElement).closest('button.tsui-copy-code') as HTMLButtonElement | null;
  if (btn && root.contains(btn)) {
    e.preventDefault();
    const wrap = btn.closest('.tsui-code-block');
    const codeEl = wrap?.querySelector('pre code') || wrap?.querySelector('pre');
    const text = codeEl?.textContent ?? '';
    if (text) void navigator.clipboard?.writeText(text);
    btn.classList.add('is-copied');
    window.setTimeout(() => btn.classList.remove('is-copied'), 1200);
    return true;
  }
  return false;
}

export function enhanceCodeCopyHtml(html: string): string {
  return html.replace(/<pre\b[\s\S]*?<\/pre>/gi, (block) => {
    if (/\btsui-mermaid-source\b|\blanguage-mermaid\b/i.test(block)) return block;
    return `<div class="tsui-code-block"><div class="tsui-code-toolbar"><button type="button" class="tsui-copy-code" aria-label="Copy code">Copy</button></div>${block}</div>`;
  });
}
