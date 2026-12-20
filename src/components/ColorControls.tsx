import { useEffect, useMemo, useState, type PointerEvent } from 'react';
import { clamp, hexToHsv, hexToRgb, hsvToHex, normalizeHex, rgbToHex } from '../lib/color';
import { Icon } from './Icon';
import { Popover } from './Popover';
import { TextBox } from './TextBox';

export const DEFAULT_COLOR_PALETTE = [
  '#ef4444',
  '#f97316',
  '#eab308',
  '#22c55e',
  '#14b8a6',
  '#0ea5e9',
  '#3b82f6',
  '#6366f1',
  '#a855f7',
  '#ec4899',
  '#0f172a',
  '#334155',
  '#64748b',
  '#94a3b8',
  '#e2e8f0',
  '#ffffff',
  '#0d9488',
  '#2563eb',
  '#7c3aed',
  '#db2777',
];

function isLight(color: string) {
  const rgb = hexToRgb(color);
  if (!rgb) return false;
  return (rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1000 > 168;
}

export function ColorPalette({
  colors = DEFAULT_COLOR_PALETTE,
  value,
  onChange,
}: {
  colors?: string[];
  value?: string;
  onChange: (color: string) => void;
}) {
  const selected = value ? normalizeHex(value) : null;
  return (
    <div className="tsui-color-palette-wrap">
      <div className="tsui-color-palette" role="listbox" aria-label="Color palette">
        {colors.map((color) => {
          const normalized = normalizeHex(color) ?? color;
          const active = selected === normalized;
          return (
            <button
              key={color}
              type="button"
              role="option"
              aria-selected={active}
              aria-label={normalized}
              className={`tsui-color-swatch${active ? ' is-selected' : ''}${isLight(normalized) ? ' is-light' : ''}`}
              style={{ background: normalized }}
              title={normalized}
              onClick={() => onChange(normalized)}
            >
              {active ? <Icon name="check" size={14} /> : null}
            </button>
          );
        })}
      </div>
      {selected ? (
        <div className="tsui-color-palette-current">
          <span className={`tsui-color-swatch is-inline${isLight(selected) ? ' is-light' : ''}`} style={{ background: selected }} />
          <code>{selected}</code>
        </div>
      ) : null}
    </div>
  );
}

export function ColorPalettePopover({
  colors,
  value,
  onChange,
  label = 'Color',
}: {
  colors?: string[];
  value?: string;
  onChange: (color: string) => void;
  label?: string;
}) {
  const current = value ? normalizeHex(value) : null;
  return (
    <Popover
      anchor={
        <button type="button" className="tsui-color-trigger">
          <span
            className={`tsui-color-swatch is-inline${current && isLight(current) ? ' is-light' : ''}`}
            style={{ background: current ?? 'transparent' }}
          />
          <span>{label}</span>
          {current ? <code>{current}</code> : null}
          <Icon name="chevron-down" size={14} />
        </button>
      }
    >
      <ColorPalette colors={colors} value={value} onChange={onChange} />
    </Popover>
  );
}

export function ColorPicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (color: string) => void;
}) {
  const normalized = normalizeHex(value) ?? '#000000';
  const hsv = useMemo(() => hexToHsv(normalized), [normalized]);
  const rgb = useMemo(() => hexToRgb(normalized) ?? { r: 0, g: 0, b: 0 }, [normalized]);
  const [hexDraft, setHexDraft] = useState(normalized);

  useEffect(() => {
    setHexDraft(normalized);
  }, [normalized]);

  const applyHsv = (next: { h?: number; s?: number; v?: number }) => {
    onChange(hsvToHex({ h: next.h ?? hsv.h, s: next.s ?? hsv.s, v: next.v ?? hsv.v }));
  };

  const onSquarePointer = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const s = clamp((event.clientX - rect.left) / rect.width, 0, 1);
    const v = clamp(1 - (event.clientY - rect.top) / rect.height, 0, 1);
    applyHsv({ s, v });
  };

  const setChannel = (channel: 'r' | 'g' | 'b', raw: string) => {
    const next = { ...rgb, [channel]: clamp(Number(raw) || 0, 0, 255) };
    onChange(rgbToHex(next));
  };

  const pickScreen = async () => {
    const EyeDropperCtor = (window as Window & { EyeDropper?: new () => { open: () => Promise<{ sRGBHex: string }> } }).EyeDropper;
    if (!EyeDropperCtor) return;
    try {
      const result = await new EyeDropperCtor().open();
      const next = normalizeHex(result.sRGBHex);
      if (next) onChange(next);
    } catch {
      /* user cancelled */
    }
  };

  return (
    <div className="tsui-color-picker">
      <div
        className="tsui-color-square"
        style={{ backgroundColor: `hsl(${hsv.h} 100% 50%)` }}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          onSquarePointer(event);
        }}
        onPointerMove={(event) => {
          if (event.buttons !== 1) return;
          onSquarePointer(event);
        }}
      >
        <span
          className="tsui-color-square-thumb"
          style={{ left: `${hsv.s * 100}%`, top: `${(1 - hsv.v) * 100}%`, background: normalized }}
        />
      </div>
      <label className="tsui-color-hue-wrap">
        <span>Hue</span>
        <input
          className="tsui-color-hue"
          type="range"
          min={0}
          max={360}
          value={Math.round(hsv.h)}
          aria-label="Hue"
          onChange={(event) => applyHsv({ h: Number(event.target.value) })}
        />
      </label>
      <div className="tsui-color-picker-row">
        <span
          className={`tsui-color-preview${isLight(normalized) ? ' is-light' : ''}`}
          style={{ background: normalized }}
          aria-hidden
        />
        <TextBox
          value={hexDraft}
          aria-label="Hex color"
          spellCheck={false}
          onChange={(event) => {
            const next = event.target.value;
            setHexDraft(next);
            const parsed = normalizeHex(next);
            if (parsed) onChange(parsed);
          }}
        />
        {'EyeDropper' in window ? (
          <button type="button" className="tsui-color-eyedropper" aria-label="Pick color from screen" onClick={() => void pickScreen()}>
            <Icon name="eye" size={16} />
          </button>
        ) : null}
      </div>
      <div className="tsui-color-rgb">
        {(['r', 'g', 'b'] as const).map((channel) => (
          <label key={channel}>
            <span>{channel.toUpperCase()}</span>
            <TextBox
              type="number"
              min={0}
              max={255}
              value={Math.round(rgb[channel])}
              aria-label={channel.toUpperCase()}
              onChange={(event) => setChannel(channel, event.target.value)}
            />
          </label>
        ))}
      </div>
    </div>
  );
}
