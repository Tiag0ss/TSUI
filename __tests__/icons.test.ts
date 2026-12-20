import { describe, expect, it } from 'vitest';
import { ICON_GROUPS, ICON_NAMES, ICONS } from '../src/icons/paths';

describe('Lucide icon registry', () => {
  it('ships the full canonical Lucide set', () => {
    expect(ICON_NAMES.length).toBeGreaterThan(2000);
    expect(ICON_NAMES).toContain('pizza');
    expect(ICON_NAMES).toContain('house');
    expect(ICON_NAMES).toContain('x');
    expect(ICON_NAMES).toContain('funnel');
    expect(ICONS.pizza).toBeTruthy();
    expect(ICONS.house).toBeTruthy();
    expect(ICONS.x).toBeTruthy();
  });

  it('uses Lucide names only', () => {
    expect(ICON_NAMES).not.toContain('close');
    expect(ICON_NAMES).not.toContain('home');
    expect(ICON_NAMES).not.toContain('warning');
    expect(ICONS).not.toHaveProperty('close');
    expect(ICONS).not.toHaveProperty('home');
  });

  it('groups every canonical name once', () => {
    const grouped = ICON_GROUPS.flatMap((group) => group.names);
    expect(grouped).toEqual([...ICON_NAMES]);
  });
});
