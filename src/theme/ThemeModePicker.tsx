import { Button } from '../components/Button';
import type { ThemeMode } from './theme';

const MODES: ThemeMode[] = ['system', 'light', 'dark'];

export function ThemeModePicker({
  mode,
  onChange,
}: {
  mode: ThemeMode;
  onChange: (mode: ThemeMode) => void;
}) {
  return (
    <div className="tsui-theme-grid tsui-theme-grid-3" role="group" aria-label="Theme mode">
      {MODES.map((item) => (
        <Button
          key={item}
          size="sm"
          variant={mode === item ? 'primary' : 'secondary'}
          onClick={() => onChange(item)}
        >
          {item[0].toUpperCase() + item.slice(1)}
        </Button>
      ))}
    </div>
  );
}
