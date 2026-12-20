import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

const MIN_ZOOM = 0.1;
const MAX_ZOOM = 8;
const ZOOM_STEP = 1.15;
const FIT_PADDING = 0.9;

type Pan = { x: number; y: number };
type Size = { w: number; h: number };

function clampZoom(z: number): number {
  return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, z));
}

/** Mermaid often emits width="100%", which collapses inside an absolutely positioned host. */
function sizeSvgFromViewBox(svg: SVGSVGElement): void {
  const viewBox = svg.viewBox?.baseVal;
  const width = viewBox?.width || Number.parseFloat(svg.getAttribute('width') || '') || 0;
  const height = viewBox?.height || Number.parseFloat(svg.getAttribute('height') || '') || 0;
  if (width < 1 || height < 1) return;
  svg.setAttribute('width', String(width));
  svg.setAttribute('height', String(height));
  svg.style.maxWidth = 'none';
  svg.style.width = `${width}px`;
  svg.style.height = `${height}px`;
}

function measureNaturalSize(body: HTMLElement, svg: SVGSVGElement): Size | null {
  sizeSvgFromViewBox(svg);
  const prev = body.style.transform;
  body.style.transform = 'translate(0px, 0px) scale(1)';
  body.style.transformOrigin = '0 0';
  void body.offsetWidth;
  const bodyRect = body.getBoundingClientRect();
  const svgRect = svg.getBoundingClientRect();
  body.style.transform = prev;
  const w = Math.max(bodyRect.width, svgRect.width);
  const h = Math.max(bodyRect.height, svgRect.height);
  if (w < 1 || h < 1) return null;
  return { w, h };
}

export function MermaidLightbox({
  svgHtml,
  onClose,
}: {
  svgHtml: string | null;
  onClose: () => void;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const naturalRef = useRef<Size | null>(null);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  } | null>(null);
  const [zoom, setZoom] = useState(1);
  const [zoomEnabled, setZoomEnabled] = useState(true);
  const [pan, setPan] = useState<Pan>({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [natural, setNatural] = useState<Size | null>(null);
  const [stageSize, setStageSize] = useState<Size>({ w: 0, h: 0 });

  const fitToStage = useCallback(() => {
    const stage = stageRef.current;
    const body = bodyRef.current;
    if (!stage || !body) return;
    const svg = body.querySelector('svg');
    if (!svg) return;

    const stageW = stage.clientWidth;
    const stageH = stage.clientHeight;
    if (stageW < 1 || stageH < 1) return;
    setStageSize({ w: stageW, h: stageH });

    const size = measureNaturalSize(body, svg);
    if (!size) return;

    naturalRef.current = size;
    setNatural(size);

    const fit = clampZoom(Math.min(stageW / size.w, stageH / size.h) * FIT_PADDING);
    setZoom(fit);
    setPan({ x: 0, y: 0 });
  }, []);

  useEffect(() => {
    setZoomEnabled(true);
    setDragging(false);
    dragRef.current = null;
    naturalRef.current = null;
    setNatural(null);
  }, [svgHtml]);

  useLayoutEffect(() => {
    if (!svgHtml) return;
    let cancelled = false;
    const run = () => {
      if (!cancelled) fitToStage();
    };
    const id1 = requestAnimationFrame(() => {
      run();
      requestAnimationFrame(run);
      window.setTimeout(run, 50);
      window.setTimeout(run, 150);
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(id1);
    };
  }, [svgHtml, fitToStage]);

  useEffect(() => {
    if (!svgHtml) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (!zoomEnabled) return;
      if (event.key === '+' || event.key === '=') {
        event.preventDefault();
        setZoom((z) => clampZoom(z * ZOOM_STEP));
      }
      if (event.key === '-' || event.key === '_') {
        event.preventDefault();
        setZoom((z) => clampZoom(z / ZOOM_STEP));
      }
      if (event.key === '0') {
        event.preventDefault();
        fitToStage();
      }
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [svgHtml, onClose, zoomEnabled, fitToStage]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !svgHtml) return;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      if (zoomEnabled && (event.ctrlKey || event.metaKey)) {
        const factor = event.deltaY > 0 ? 1 / ZOOM_STEP : ZOOM_STEP;
        setZoom((z) => clampZoom(z * factor));
        return;
      }
      setPan((p) => ({
        x: p.x - event.deltaX,
        y: p.y - event.deltaY,
      }));
    };
    stage.addEventListener('wheel', onWheel, { passive: false });
    return () => stage.removeEventListener('wheel', onWheel);
  }, [svgHtml, zoomEnabled]);

  useEffect(() => {
    if (!svgHtml) return;
    const onResize = () => fitToStage();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [svgHtml, fitToStage]);

  const onPointerDown = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (event.button !== 0) return;
      const stage = stageRef.current;
      if (!stage) return;
      event.preventDefault();
      dragRef.current = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        originX: pan.x,
        originY: pan.y,
      };
      stage.setPointerCapture(event.pointerId);
      setDragging(true);
    },
    [pan.x, pan.y]
  );

  const onPointerMove = useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    event.preventDefault();
    setPan({
      x: drag.originX + (event.clientX - drag.startX),
      y: drag.originY + (event.clientY - drag.startY),
    });
  }, []);

  const endDrag = useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const stage = stageRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    if (stage?.hasPointerCapture(event.pointerId)) {
      stage.releasePointerCapture(event.pointerId);
    }
    dragRef.current = null;
    setDragging(false);
  }, []);

  if (!svgHtml) return null;

  const scale = zoomEnabled ? zoom : 1;
  const nw = natural?.w ?? 0;
  const nh = natural?.h ?? 0;
  const stageW = stageSize.w;
  const stageH = stageSize.h;
  const baseX = nw > 0 && stageW > 0 ? (stageW - nw * scale) / 2 : 0;
  const baseY = nh > 0 && stageH > 0 ? (stageH - nh * scale) / 2 : 0;

  return (
    <div
      className="tsui-mermaid-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Diagram fullscreen"
      onClick={onClose}
    >
      <div className="tsui-mermaid-lightbox-bar">
        <p>{zoomEnabled ? 'Drag to pan · Ctrl + wheel to zoom' : 'Press Esc to close'}</p>
        <div className="tsui-mermaid-lightbox-actions" onClick={(event) => event.stopPropagation()}>
          <button
            type="button"
            className={`tsui-btn tsui-btn-sm ${zoomEnabled ? 'tsui-btn-secondary' : 'tsui-btn-ghost'}`}
            aria-pressed={zoomEnabled}
            onClick={() => setZoomEnabled((value) => !value)}
          >
            {zoomEnabled ? 'Zoom on' : 'Zoom off'}
          </button>
          <button
            type="button"
            className="tsui-btn tsui-btn-ghost tsui-btn-sm"
            disabled={!zoomEnabled || zoom <= MIN_ZOOM}
            aria-label="Zoom out"
            onClick={() => setZoom((z) => clampZoom(z / ZOOM_STEP))}
          >
            −
          </button>
          <span className="tsui-mermaid-lightbox-zoom">{Math.round(scale * 100)}%</span>
          <button
            type="button"
            className="tsui-btn tsui-btn-ghost tsui-btn-sm"
            disabled={!zoomEnabled || zoom >= MAX_ZOOM}
            aria-label="Zoom in"
            onClick={() => setZoom((z) => clampZoom(z * ZOOM_STEP))}
          >
            +
          </button>
          <button type="button" className="tsui-btn tsui-btn-ghost tsui-btn-sm" onClick={() => fitToStage()}>
            Fit
          </button>
          <button type="button" className="tsui-btn tsui-btn-ghost tsui-btn-sm" onClick={onClose} aria-label="Close">
            Close
          </button>
        </div>
      </div>
      <div
        ref={stageRef}
        className={`tsui-mermaid-lightbox-stage${dragging ? ' is-dragging' : ''}`}
        onClick={(event) => event.stopPropagation()}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div
          ref={bodyRef}
          className="tsui-mermaid tsui-mermaid-lightbox-body"
          style={{
            transform: `translate(${baseX + pan.x}px, ${baseY + pan.y}px) scale(${scale})`,
            transformOrigin: '0 0',
          }}
          dangerouslySetInnerHTML={{ __html: svgHtml }}
        />
      </div>
    </div>
  );
}
