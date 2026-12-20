import { describe, expect, it } from 'vitest';
import { hexToHsv, hsvToHex, normalizeHex } from '../src/lib/color';

describe('color helpers', () => {
  it('normalizes short and long hex values', () => {
    expect(normalizeHex('#0D9')).toBe('#00dd99');
    expect(normalizeHex('0d9488')).toBe('#0d9488');
    expect(normalizeHex('nope')).toBeNull();
  });

  it('round-trips a hex color through HSV', () => {
    expect(hsvToHex(hexToHsv('#0d9488'))).toBe('#0d9488');
  });
});
