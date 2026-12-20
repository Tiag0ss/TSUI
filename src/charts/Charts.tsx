import { useMemo, useState, type ReactNode, type WheelEvent } from 'react';

export type ChartPoint = { label: string; value: number; color?: string };
export type ChartSeries = { label: string; values: number[]; color?: string };

const PALETTE = ['var(--tsui-accent)', '#0ea5e9', '#22c55e', '#f59e0b', '#a855f7', '#ef4444'];

function maxValue(values: number[]) {
  return Math.max(1, ...values);
}

function seriesFromData(data: ChartPoint[] | undefined, series: ChartSeries[] | undefined, categories: string[] | undefined) {
  if (series?.length) {
    return {
      categories: categories ?? series[0]!.values.map((_, index) => String(index + 1)),
      series,
    };
  }
  const points = data ?? [];
  return {
    categories: points.map((item) => item.label),
    series: [{ label: 'Value', values: points.map((item) => item.value), color: points[0]?.color }],
  };
}

function ChartFrame({
  title,
  height,
  children,
  legend,
  onReset,
}: {
  title: string;
  height: number;
  children: ReactNode;
  legend?: ChartSeries[];
  onReset?: () => void;
}) {
  return (
    <div className="tsui-chart-frame">
      <div className="tsui-chart" style={{ height }}>
        {children}
      </div>
      {legend && legend.length > 1 ? (
        <ul className="tsui-chart-legend">
          {legend.map((item, index) => (
            <li key={item.label}>
              <span style={{ background: item.color ?? PALETTE[index % PALETTE.length] }} />
              {item.label}
            </li>
          ))}
        </ul>
      ) : null}
      {onReset ? (
        <button type="button" className="tsui-chart-reset" onClick={onReset}>
          Reset zoom
        </button>
      ) : null}
      <span className="tsui-sr-only">{title}</span>
    </div>
  );
}

function useZoom(length: number, enabled: boolean) {
  const [range, setRange] = useState({ start: 0, end: Math.max(0, length - 1) });
  const start = Math.min(range.start, Math.max(0, length - 1));
  const end = Math.max(start, Math.min(range.end, Math.max(0, length - 1)));
  const onWheel = (event: WheelEvent<SVGSVGElement>) => {
    if (!enabled || length < 3) return;
    event.preventDefault();
    const span = end - start;
    if (event.deltaY < 0 && span > 1) {
      setRange({ start: Math.min(start + 1, end - 1), end: Math.max(end - 1, start + 1) });
    } else if (event.deltaY > 0) {
      setRange({ start: Math.max(0, start - 1), end: Math.min(length - 1, end + 1) });
    }
  };
  return { start, end, onWheel, reset: () => setRange({ start: 0, end: Math.max(0, length - 1) }) };
}

function Cartesian({
  kind,
  data,
  series,
  categories,
  height = 220,
  zoom = true,
}: {
  kind: 'bar' | 'line' | 'area';
  data?: ChartPoint[];
  series?: ChartSeries[];
  categories?: string[];
  height?: number;
  zoom?: boolean;
}) {
  const model = useMemo(() => seriesFromData(data, series, categories), [categories, data, series]);
  const zoomState = useZoom(model.categories.length, zoom);
  const cats = model.categories.slice(zoomState.start, zoomState.end + 1);
  const sliced = model.series.map((item) => ({ ...item, values: item.values.slice(zoomState.start, zoomState.end + 1) }));
  const width = 420;
  const pad = { top: 12, right: 12, bottom: 36, left: 36 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const max = maxValue(sliced.flatMap((item) => item.values));
  const ticks = [0, 0.5, 1].map((part) => Math.round(max * part));

  const xAt = (index: number) => pad.left + (cats.length <= 1 ? plotW / 2 : (index / (cats.length - 1)) * plotW);
  const yAt = (value: number) => pad.top + plotH - (value / max) * plotH;
  const barGroup = plotW / Math.max(1, cats.length);

  return (
    <ChartFrame
      title={`${kind} chart`}
      height={height}
      legend={model.series}
      onReset={zoom && model.categories.length > 2 ? zoomState.reset : undefined}
    >
      <svg
        className="tsui-chart-svg"
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={`${kind} chart`}
        onWheel={zoomState.onWheel}
      >
        {ticks.map((tick) => {
          const y = yAt(tick);
          return (
            <g key={tick}>
              <line x1={pad.left} y1={y} x2={width - pad.right} y2={y} className="tsui-chart-grid" />
              <text x={pad.left - 6} y={y + 3} textAnchor="end" className="tsui-chart-axis">
                {tick}
              </text>
            </g>
          );
        })}
        <line x1={pad.left} y1={pad.top} x2={pad.left} y2={pad.top + plotH} className="tsui-chart-axis-line" />
        <line x1={pad.left} y1={pad.top + plotH} x2={width - pad.right} y2={pad.top + plotH} className="tsui-chart-axis-line" />
        {kind === 'bar'
          ? cats.map((label, index) =>
              sliced.map((item, seriesIndex) => {
                const barW = Math.max(4, (barGroup * 0.7) / sliced.length);
                const x = pad.left + index * barGroup + barGroup * 0.15 + seriesIndex * barW;
                const y = yAt(item.values[index] ?? 0);
                return (
                  <rect
                    key={`${item.label}-${label}`}
                    x={x}
                    y={y}
                    width={barW - 1}
                    height={Math.max(0, pad.top + plotH - y)}
                    fill={item.color ?? PALETTE[seriesIndex % PALETTE.length]}
                  >
                    <title>{`${label}: ${item.values[index] ?? 0}`}</title>
                  </rect>
                );
              }),
            )
          : sliced.map((item, seriesIndex) => {
              const color = item.color ?? PALETTE[seriesIndex % PALETTE.length];
              const points = item.values.map((value, index) => `${xAt(index)},${yAt(value)}`).join(' ');
              const area = `${pad.left},${pad.top + plotH} ${points} ${xAt(item.values.length - 1)},${pad.top + plotH}`;
              return (
                <g key={item.label}>
                  {kind === 'area' ? <polygon points={area} fill={color} opacity="0.22" /> : null}
                  <polyline fill="none" stroke={color} strokeWidth="2.5" points={points} />
                  {item.values.map((value, index) => (
                    <circle key={`${item.label}-${index}`} cx={xAt(index)} cy={yAt(value)} r="3" fill={color}>
                      <title>{`${cats[index]}: ${value}`}</title>
                    </circle>
                  ))}
                </g>
              );
            })}
        {cats.map((label, index) => (
          <text
            key={label}
            x={kind === 'bar' ? pad.left + index * barGroup + barGroup / 2 : xAt(index)}
            y={height - 12}
            textAnchor="middle"
            className="tsui-chart-axis"
          >
            {label}
          </text>
        ))}
      </svg>
    </ChartFrame>
  );
}

export function BarChart({
  data,
  series,
  categories,
  height = 220,
  zoom = true,
}: {
  data?: ChartPoint[];
  series?: ChartSeries[];
  categories?: string[];
  height?: number;
  zoom?: boolean;
}) {
  return <Cartesian kind="bar" data={data} series={series} categories={categories} height={height} zoom={zoom} />;
}

export function LineChart({
  data,
  series,
  categories,
  height = 220,
  zoom = true,
}: {
  data?: ChartPoint[];
  series?: ChartSeries[];
  categories?: string[];
  height?: number;
  zoom?: boolean;
}) {
  return <Cartesian kind="line" data={data} series={series} categories={categories} height={height} zoom={zoom} />;
}

export function AreaChart({
  data,
  series,
  categories,
  height = 220,
  zoom = true,
}: {
  data?: ChartPoint[];
  series?: ChartSeries[];
  categories?: string[];
  height?: number;
  zoom?: boolean;
}) {
  return <Cartesian kind="area" data={data} series={series} categories={categories} height={height} zoom={zoom} />;
}

export function ScatterChart({
  data,
  height = 220,
}: {
  data: Array<{ x: number; y: number; label?: string; color?: string }>;
  height?: number;
}) {
  const width = 420;
  const pad = { top: 12, right: 12, bottom: 32, left: 36 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const maxX = Math.max(1, ...data.map((item) => item.x));
  const maxY = Math.max(1, ...data.map((item) => item.y));
  return (
    <ChartFrame title="Scatter chart" height={height}>
      <svg className="tsui-chart-svg" viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Scatter chart">
        <line x1={pad.left} y1={pad.top} x2={pad.left} y2={pad.top + plotH} className="tsui-chart-axis-line" />
        <line x1={pad.left} y1={pad.top + plotH} x2={width - pad.right} y2={pad.top + plotH} className="tsui-chart-axis-line" />
        {data.map((item, index) => {
          const x = pad.left + (item.x / maxX) * plotW;
          const y = pad.top + plotH - (item.y / maxY) * plotH;
          return (
            <circle key={`${item.label ?? index}`} cx={x} cy={y} r="4.5" fill={item.color ?? PALETTE[index % PALETTE.length]}>
              <title>{item.label ?? `${item.x}, ${item.y}`}</title>
            </circle>
          );
        })}
      </svg>
    </ChartFrame>
  );
}

export function PieChart({ data, size = 180 }: { data: ChartPoint[]; size?: number }) {
  const total = data.reduce((sum, item) => sum + item.value, 0) || 1;
  let angle = 0;
  const radius = size / 2;
  const slices = data.map((item, index) => {
    const portion = (item.value / total) * Math.PI * 2;
    const start = angle;
    angle += portion;
    const x1 = radius + radius * Math.cos(start - Math.PI / 2);
    const y1 = radius + radius * Math.sin(start - Math.PI / 2);
    const x2 = radius + radius * Math.cos(angle - Math.PI / 2);
    const y2 = radius + radius * Math.sin(angle - Math.PI / 2);
    const large = portion > Math.PI ? 1 : 0;
    const color = item.color ?? PALETTE[index % PALETTE.length];
    return (
      <path
        key={item.label}
        d={`M ${radius} ${radius} L ${x1} ${y1} A ${radius} ${radius} 0 ${large} 1 ${x2} ${y2} Z`}
        fill={color}
      />
    );
  });
  return (
    <div className="tsui-chart-pie">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label="Pie chart">
        {slices}
      </svg>
      <ul>
        {data.map((item, index) => (
          <li key={item.label}>
            <span style={{ background: item.color ?? PALETTE[index % PALETTE.length] }} />
            {item.label} ({item.value})
          </li>
        ))}
      </ul>
    </div>
  );
}
