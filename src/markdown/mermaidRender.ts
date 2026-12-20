import { mermaidTsuiInit, withElkConfig } from './mermaidTheme';

type MermaidApi = typeof import('mermaid').default;

/** Per-root generation so preview + print can render concurrently. */
const rootGenerations = new WeakMap<HTMLElement, number>();
let initialized = false;
let mermaidApi: MermaidApi | null = null;
let initKey = '';

async function ensureMermaidElk(): Promise<MermaidApi> {
  const init = mermaidTsuiInit({ useMaxWidth: true, background: 'transparent' });
  const nextKey = JSON.stringify({
    darkMode: init.darkMode,
    fontFamily: init.fontFamily,
    themeVariables: init.themeVariables,
  });
  if (initialized && mermaidApi && initKey === nextKey) return mermaidApi;

  const [{ default: mermaid }, elkMod] = await Promise.all([
    import('mermaid'),
    import('@mermaid-js/layout-elk'),
  ]);
  const elkLayouts = (elkMod as { default?: unknown }).default ?? elkMod;
  if (!Array.isArray(elkLayouts) || elkLayouts.length === 0) {
    throw new Error('@mermaid-js/layout-elk export is empty');
  }
  if (!initialized) mermaid.registerLayoutLoaders(elkLayouts);
  mermaid.initialize(init);
  mermaidApi = mermaid;
  initialized = true;
  initKey = nextKey;
  return mermaid;
}

function decorateMermaidExpand(wrap: HTMLElement): void {
  if (wrap.querySelector('.tsui-mermaid-expand')) return;
  const doc = wrap.ownerDocument;
  const btn = doc.createElement('button');
  btn.type = 'button';
  btn.className = 'tsui-mermaid-expand';
  btn.title = 'Expand diagram';
  btn.setAttribute('aria-label', 'Expand diagram');
  btn.textContent = 'Expand';
  wrap.appendChild(btn);
}

/**
 * @mermaid-js/layout-elk JSON.stringifies its graph on layout failure; the graph holds
 * circular DOM refs, which masks the real error as "cyclic object value".
 */
async function withCycleSafeJsonStringify<T>(fn: () => Promise<T>): Promise<T> {
  const native = JSON.stringify;
  JSON.stringify = ((value: unknown, replacer?: unknown, space?: unknown) => {
    const seen = new WeakSet<object>();
    const safeReplacer = (key: string, val: unknown) => {
      let next = val;
      if (typeof replacer === 'function') {
        next = (replacer as (k: string, v: unknown) => unknown)(key, val);
      }
      if (typeof next === 'object' && next !== null) {
        if (seen.has(next as object)) return undefined;
        if (typeof (next as { node?: unknown }).node === 'function') return undefined;
        if (next instanceof Element || next instanceof Node) return undefined;
        seen.add(next as object);
      }
      return next;
    };
    return native(value, safeReplacer, space as number | string);
  }) as typeof JSON.stringify;

  try {
    return await fn();
  } finally {
    JSON.stringify = native;
  }
}

function formatMermaidError(error: unknown): string {
  if (error == null) return 'Unknown error';
  if (typeof error === 'string') return error;
  if (error instanceof Error) return error.message || error.name;
  if (typeof error === 'object') {
    const o = error as { str?: unknown; message?: unknown };
    if (typeof o.str === 'string' && o.str.trim()) return o.str;
    if (typeof o.message === 'string' && o.message.trim()) return o.message;
  }
  return 'Mermaid render failed';
}

function decodeBasicEntities(text: string): string {
  return text
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&');
}

function isHtmlElement(node: Node | null | undefined): node is HTMLElement {
  return !!node && node.nodeType === Node.ELEMENT_NODE;
}

function collectMermaidPres(root: HTMLElement): HTMLElement[] {
  const found = new Set<HTMLElement>();
  root.querySelectorAll('pre.tsui-mermaid-source').forEach((el) => {
    if (isHtmlElement(el)) found.add(el);
  });
  root.querySelectorAll('code.language-mermaid').forEach((el) => {
    const pre = el.closest('pre');
    if (isHtmlElement(pre)) found.add(pre);
  });
  return Array.from(found);
}

function showMermaidError(el: HTMLElement, source: string, error: unknown): void {
  const wrap = el.ownerDocument.createElement('div');
  wrap.className = 'tsui-mermaid tsui-mermaid-error';
  wrap.textContent = `Mermaid/ELK error: ${formatMermaidError(error)}\n\n${source}`;
  el.replaceWith(wrap);
}

type EdgePoint = { x: number; y: number };

/**
 * ELK lays out orthogonal bend points, but @mermaid-js/layout-elk forces curve:'rounded'.
 * Redraw as a sharp M/L polyline so edges stay H/V with 90° corners.
 */
function forceSharpOrthogonalEdges(root: HTMLElement): void {
  const paths = root.querySelectorAll(
    'path[data-points], path[data-et="edge"], .edgePaths path, path.flowchart-link'
  );
  paths.forEach((node) => {
    const path = node as SVGPathElement;
    const encoded = path.getAttribute('data-points');
    if (!encoded) return;
    try {
      const points = JSON.parse(atob(encoded)) as EdgePoint[];
      if (!Array.isArray(points) || points.length < 2) return;
      const cleaned: EdgePoint[] = [];
      for (const p of points) {
        if (!Number.isFinite(p?.x) || !Number.isFinite(p?.y)) continue;
        const prev = cleaned[cleaned.length - 1];
        if (prev && Math.abs(prev.x - p.x) < 0.01 && Math.abs(prev.y - p.y) < 0.01) continue;
        cleaned.push({ x: p.x, y: p.y });
      }
      if (cleaned.length < 2) return;
      path.setAttribute(
        'd',
        cleaned.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join('')
      );
    } catch {
      /* ignore malformed data-points */
    }
  });
}

async function renderWithElk(mermaid: MermaidApi, source: string, widthPx: number): Promise<string> {
  const id = `tsuiMmd${Date.now()}${Math.random().toString(36).slice(2, 9)}`;
  const host = document.createElement('div');
  host.setAttribute('data-tsui-mmd-host', id);
  host.style.cssText = [
    'position:fixed',
    'left:0',
    'top:0',
    `width:${Math.max(320, Math.floor(widthPx))}px`,
    'height:auto',
    'opacity:0',
    'pointer-events:none',
    'z-index:-1',
    'overflow:visible',
  ].join(';');
  document.body.appendChild(host);

  try {
    const prepared = withElkConfig(source);
    const { svg } = await withCycleSafeJsonStringify(() => mermaid.render(id, prepared, host));
    return svg;
  } finally {
    host.remove();
  }
}

/**
 * Turn ```mermaid code blocks into ELK diagrams.
 */
export async function renderMermaidInRoot(root: HTMLElement | null): Promise<void> {
  if (!root || typeof window === 'undefined') return;
  const generation = (rootGenerations.get(root) || 0) + 1;
  rootGenerations.set(root, generation);
  const stillCurrent = () => rootGenerations.get(root) === generation && root.isConnected;

  let mermaid: MermaidApi;
  try {
    mermaid = await ensureMermaidElk();
  } catch (err) {
    if (!stillCurrent()) return;
    for (const pre of collectMermaidPres(root)) {
      showMermaidError(pre, '', err);
    }
    return;
  }

  await new Promise<void>((r) => requestAnimationFrame(() => r()));
  if (!stillCurrent()) return;

  const blocks = collectMermaidPres(root);
  if (!blocks.length) return;

  const widthPx = root.clientWidth || root.getBoundingClientRect().width || 720;
  const doc = root.ownerDocument;

  for (let i = 0; i < blocks.length; i++) {
    if (!stillCurrent()) return;

    const pre = blocks[i];
    if (!root.contains(pre)) continue;

    const code = pre.querySelector('code') || pre;
    const source = decodeBasicEntities(code.textContent || '').trim();
    if (!source) continue;

    const closestBlock = pre.closest('.tsui-code-block');
    const outer: HTMLElement = isHtmlElement(closestBlock) ? closestBlock : pre;

    try {
      const svg = await renderWithElk(mermaid, source, widthPx);
      if (!stillCurrent() || !root.contains(outer)) return;
      const wrap = doc.createElement('div');
      wrap.className = 'tsui-mermaid';
      wrap.innerHTML = svg;
      wrap.dataset.mermaidRendered = '1';
      outer.replaceWith(wrap);
      forceSharpOrthogonalEdges(wrap);
      decorateMermaidExpand(wrap);
    } catch (error) {
      if (!root.contains(outer)) continue;
      showMermaidError(outer, source, error);
    }
  }
}
