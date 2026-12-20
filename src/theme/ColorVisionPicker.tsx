import { COLOR_VISION_MODES, type ColorVisionMode } from './theme';

const LABELS: Record<ColorVisionMode, string> = {
  default: 'Default',
  deuteranopia: 'Deuteranopia',
  protanopia: 'Protanopia',
  tritanopia: 'Tritanopia',
};

export function ColorVisionPicker({
  mode,
  onChange,
}: {
  mode: ColorVisionMode;
  onChange: (mode: ColorVisionMode) => void;
}) {
  return (
    <div>
      <p className="tsui-label">Color vision</p>
      <div className="tsui-theme-grid">
        {COLOR_VISION_MODES.map((item) => (
          <button
            key={item}
            type="button"
            className={`tsui-btn tsui-btn-sm ${mode === item ? 'tsui-btn-primary' : 'tsui-btn-secondary'}`}
            aria-pressed={mode === item}
            onClick={() => onChange(item)}
          >
            {LABELS[item]}
          </button>
        ))}
      </div>
    </div>
  );
}
