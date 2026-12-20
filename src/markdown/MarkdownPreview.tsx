import { useCallback, useEffect, useRef, useState } from 'react';
import { ImageLightbox } from '../components/ImageLightbox';
import { MermaidLightbox } from '../components/MermaidLightbox';
import { handleMarkdownCodeCopyClick } from './codeCopy';
import { renderMermaidInRoot } from './mermaidRender';
import { renderMarkdown, type MarkdownRenderOptions } from './renderMarkdown';

export type MarkdownPreviewProps = {
  markdown: string;
  className?: string;
  renderOptions?: MarkdownRenderOptions;
};

export function MarkdownPreview({ markdown, className, renderOptions }: MarkdownPreviewProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [image, setImage] = useState<{ src: string; alt: string } | null>(null);
  const [diagram, setDiagram] = useState<string | null>(null);
  const html = renderMarkdown(markdown, renderOptions);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const render = () => {
      root.innerHTML = html;
      void renderMermaidInRoot(root);
    };
    render();

    const observer = new MutationObserver(render);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'data-theme-palette', 'style'],
    });
    return () => observer.disconnect();
  }, [html]);

  const onClick = useCallback((event: React.MouseEvent<HTMLDivElement>) => {
    const root = rootRef.current;
    if (!root) return;
    if (handleMarkdownCodeCopyClick(event.nativeEvent, root)) return;

    const target = event.target as HTMLElement;
    const diagramHit = target.closest('.tsui-mermaid-expand, .tsui-mermaid:not(.tsui-mermaid-error) svg');
    if (diagramHit && root.contains(diagramHit)) {
      event.preventDefault();
      const wrap = diagramHit.closest('.tsui-mermaid');
      const svg = wrap?.querySelector('svg');
      if (svg) setDiagram(svg.outerHTML);
      return;
    }

    const img = target.closest('img');
    if (img && root.contains(img)) {
      event.preventDefault();
      setImage({ src: img.getAttribute('src') || '', alt: img.getAttribute('alt') || '' });
      return;
    }

    const toc = target.closest('a.tsui-toc-link') as HTMLAnchorElement | null;
    if (toc && root.contains(toc)) {
      const id = toc.getAttribute('href')?.replace(/^#/, '');
      if (id) {
        event.preventDefault();
        root.querySelector(`#${CSS.escape(id)}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, []);

  return (
    <>
      <div
        ref={rootRef}
        className={['tsui-md-preview', className].filter(Boolean).join(' ')}
        onClick={onClick}
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <ImageLightbox src={image?.src ?? null} alt={image?.alt} onClose={() => setImage(null)} />
      <MermaidLightbox svgHtml={diagram} onClose={() => setDiagram(null)} />
    </>
  );
}
