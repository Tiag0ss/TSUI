import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  applyColorVisionMode,
  applyThemeMode,
  applyThemePalette,
  getStoredColorVisionMode,
  getStoredThemeMode,
  getStoredThemePalette,
  setColorVisionMode as persistColorVision,
  setThemeMode as persistThemeMode,
  setThemePalette as persistThemePalette,
  type ColorVisionMode,
  type ThemeMode,
  type ThemePalette,
} from './theme';

type ThemeContextValue = {
  mode: ThemeMode;
  palette: ThemePalette;
  colorVision: ColorVisionMode;
  setMode: (mode: ThemeMode) => void;
  setPalette: (palette: ThemePalette) => void;
  setColorVision: (mode: ColorVisionMode) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>('system');
  const [palette, setPaletteState] = useState<ThemePalette>('synapse');
  const [colorVision, setColorVisionState] = useState<ColorVisionMode>('default');

  useEffect(() => {
    const nextMode = getStoredThemeMode();
    const nextPalette = getStoredThemePalette();
    const nextVision = getStoredColorVisionMode();
    setModeState(nextMode);
    setPaletteState(nextPalette);
    setColorVisionState(nextVision);
    applyThemeMode(nextMode);
    applyThemePalette(nextPalette);
    applyColorVisionMode(nextVision);

    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onMedia = () => {
      if (getStoredThemeMode() === 'system') applyThemeMode('system');
    };
    media.addEventListener('change', onMedia);
    return () => media.removeEventListener('change', onMedia);
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      mode,
      palette,
      colorVision,
      setMode: (next) => {
        persistThemeMode(next);
        setModeState(next);
      },
      setPalette: (next) => {
        persistThemePalette(next);
        setPaletteState(next);
      },
      setColorVision: (next) => {
        persistColorVision(next);
        setColorVisionState(next);
      },
    }),
    [mode, palette, colorVision]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return ctx;
}
