export type ThemeMode = 'system' | 'light' | 'dark';
export type ThemePalette = 'synapse' | 'catppuccin' | 'ocean' | 'forest' | 'ledger' | 'ember';
export type ColorVisionMode = 'default' | 'deuteranopia' | 'protanopia' | 'tritanopia';

export const THEME_PALETTES: ThemePalette[] = ['synapse', 'catppuccin', 'ocean', 'forest', 'ledger', 'ember'];
export const DEFAULT_THEME_PALETTE: ThemePalette = 'synapse';
export const COLOR_VISION_MODES: ColorVisionMode[] = [
  'default',
  'deuteranopia',
  'protanopia',
  'tritanopia',
];

export const THEME_PALETTE_META: Record<
  ThemePalette,
  { label: string; swatchLight: string; swatchDark: string }
> = {
  synapse: { label: 'Synapse', swatchLight: '#0d9488', swatchDark: '#14b8a6' },
  catppuccin: { label: 'Catppuccin', swatchLight: '#8839ef', swatchDark: '#cba6f7' },
  ocean: { label: 'Ocean', swatchLight: '#0369a1', swatchDark: '#38bdf8' },
  forest: { label: 'Forest', swatchLight: '#059669', swatchDark: '#34d399' },
  ledger: { label: 'Ledger', swatchLight: '#0070f2', swatchDark: '#4db1ff' },
  ember: { label: 'Ember', swatchLight: '#c2410c', swatchDark: '#fb923c' },
};

const THEME_STORAGE_KEY = 'themeMode';
const THEME_PALETTE_STORAGE_KEY = 'themePalette';
const COLOR_VISION_STORAGE_KEY = 'colorVisionMode';

export const isThemeMode = (value: string): value is ThemeMode =>
  value === 'system' || value === 'light' || value === 'dark';

export const isThemePalette = (value: string): value is ThemePalette =>
  THEME_PALETTES.includes(value as ThemePalette);

export const isColorVisionMode = (value: string): value is ColorVisionMode =>
  COLOR_VISION_MODES.includes(value as ColorVisionMode);

export function resolveThemeMode(mode: ThemeMode, prefersDark = false): 'light' | 'dark' {
  if (mode === 'dark') return 'dark';
  if (mode === 'light') return 'light';
  return prefersDark ? 'dark' : 'light';
}

export const getStoredThemeMode = (): ThemeMode => {
  if (typeof window === 'undefined') return 'system';
  const stored = localStorage.getItem(THEME_STORAGE_KEY);
  if (!stored || !isThemeMode(stored)) return 'system';
  return stored;
};

export const getStoredThemePalette = (): ThemePalette => {
  if (typeof window === 'undefined') return DEFAULT_THEME_PALETTE;
  const stored = localStorage.getItem(THEME_PALETTE_STORAGE_KEY);
  if (!stored || !isThemePalette(stored)) return DEFAULT_THEME_PALETTE;
  return stored;
};

export const getStoredColorVisionMode = (): ColorVisionMode => {
  if (typeof window === 'undefined') return 'default';
  const stored = localStorage.getItem(COLOR_VISION_STORAGE_KEY);
  if (!stored || !isColorVisionMode(stored)) return 'default';
  return stored;
};

const getResolvedTheme = (mode: ThemeMode): 'light' | 'dark' => {
  if (typeof window === 'undefined') return resolveThemeMode(mode, false);
  return resolveThemeMode(mode, window.matchMedia('(prefers-color-scheme: dark)').matches);
};

export const applyThemePalette = (palette: ThemePalette): void => {
  if (typeof document === 'undefined') return;
  document.documentElement.setAttribute('data-theme-palette', palette);
};

export const applyThemeMode = (mode: ThemeMode): void => {
  if (typeof document === 'undefined') return;
  const resolvedTheme = getResolvedTheme(mode);
  const root = document.documentElement;
  root.classList.toggle('dark', resolvedTheme === 'dark');
  root.classList.toggle('light', resolvedTheme === 'light');
  root.setAttribute('data-theme-mode', mode);
};

export const applyColorVisionMode = (mode: ColorVisionMode): void => {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  if (mode === 'default') root.removeAttribute('data-color-vision');
  else root.setAttribute('data-color-vision', mode);
};

export const applyThemePreferences = (): void => {
  applyThemeMode(getStoredThemeMode());
  applyThemePalette(getStoredThemePalette());
  applyColorVisionMode(getStoredColorVisionMode());
};

export const setThemeMode = (mode: ThemeMode): void => {
  if (typeof window !== 'undefined') localStorage.setItem(THEME_STORAGE_KEY, mode);
  applyThemeMode(mode);
};

export const setThemePalette = (palette: ThemePalette): void => {
  if (typeof window !== 'undefined') localStorage.setItem(THEME_PALETTE_STORAGE_KEY, palette);
  applyThemePalette(palette);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('theme-palette-change', { detail: palette }));
  }
};

export const setColorVisionMode = (mode: ColorVisionMode): void => {
  if (typeof window !== 'undefined') localStorage.setItem(COLOR_VISION_STORAGE_KEY, mode);
  applyColorVisionMode(mode);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('color-vision-change', { detail: mode }));
  }
};

export const THEME_EARLY_APPLY_SCRIPT = `
(function () {
  try {
    var themeMode = localStorage.getItem('themeMode');
    var themePalette = localStorage.getItem('themePalette');
    var colorVisionMode = localStorage.getItem('colorVisionMode');
    var resolved = themeMode === 'dark' ? 'dark' : themeMode === 'light' ? 'light'
      : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    var root = document.documentElement;
    root.classList.toggle('dark', resolved === 'dark');
    root.classList.toggle('light', resolved === 'light');
    if (themeMode === 'system' || themeMode === 'light' || themeMode === 'dark') {
      root.setAttribute('data-theme-mode', themeMode);
    } else {
      root.setAttribute('data-theme-mode', 'system');
    }
    if (themePalette === 'synapse' || themePalette === 'catppuccin' || themePalette === 'ocean' || themePalette === 'forest' || themePalette === 'ledger' || themePalette === 'ember') {
      root.setAttribute('data-theme-palette', themePalette);
    } else {
      root.setAttribute('data-theme-palette', 'synapse');
    }
    if (colorVisionMode === 'deuteranopia' || colorVisionMode === 'protanopia' || colorVisionMode === 'tritanopia') {
      root.setAttribute('data-color-vision', colorVisionMode);
    }
  } catch (e) {}
})();
`.trim();
