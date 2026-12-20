import { describe, expect, it } from 'vitest';
import { isThemePalette, resolveThemeMode } from '../src/theme/theme';

describe('Theme helpers', () => {
  it('resolves system mode from the media preference', () => {
    expect(resolveThemeMode('system', true)).toBe('dark');
    expect(resolveThemeMode('system', false)).toBe('light');
    expect(resolveThemeMode('dark', false)).toBe('dark');
  });

  it('accepts only known palettes', () => {
    expect(isThemePalette('ocean')).toBe(true);
    expect(isThemePalette('ledger')).toBe(true);
    expect(isThemePalette('ember')).toBe(true);
    expect(isThemePalette('unknown')).toBe(false);
  });
});
