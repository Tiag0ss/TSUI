import { THEME_PALETTE_META, THEME_PALETTES, type ThemePalette } from './theme';

export function ThemePalettePicker({
  palette,
  onChange,
}: {
  palette: ThemePalette;
  onChange: (palette: ThemePalette) => void;
}) {
  return (
    <div>
      <p className="tsui-label">Palette</p>
      <div className="tsui-theme-grid">
        {THEME_PALETTES.map((item) => {
          const meta = THEME_PALETTE_META[item];
          const selected = palette === item;
          return (
            <button
              key={item}
              type="button"
              className={`tsui-btn tsui-btn-sm ${selected ? 'tsui-btn-primary' : 'tsui-btn-secondary'}`}
              aria-pressed={selected}
              onClick={() => onChange(item)}
            >
              <span className="tsui-swatch" style={{ background: meta.swatchLight }} />
              <span className="tsui-swatch" style={{ background: meta.swatchDark }} />
              {meta.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
