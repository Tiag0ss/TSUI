import { describe, expect, it } from 'vitest';
import { toCsv } from '../src/lib/csv';
import { allowsKey, filterText } from '../src/lib/keyFilter';
import { applyMask, maskComplete, unmask } from '../src/lib/mask';
import { moveSelected, reorderByIndex } from '../src/lib/order';

describe('input mask', () => {
  it('applies digit and literal slots', () => {
    expect(applyMask('20122026', '99/99/9999')).toBe('20/12/2026');
    expect(unmask('20/12/2026', '99/99/9999')).toBe('20122026');
    expect(maskComplete('20/12/2026', '99/99/9999')).toBe(true);
    expect(maskComplete('20/12/____', '99/99/9999')).toBe(false);
  });
});

describe('key filter', () => {
  it('keeps digits for the int preset', () => {
    expect(allowsKey('4', 'int')).toBe(true);
    expect(allowsKey('a', 'int')).toBe(false);
    expect(allowsKey('Backspace', 'int')).toBe(true);
    expect(filterText('a1b2', 'int')).toBe('12');
  });
});

describe('order list helpers', () => {
  const items = [
    { id: 'a', label: 'A' },
    { id: 'b', label: 'B' },
    { id: 'c', label: 'C' },
  ];

  it('moves the selected item up', () => {
    expect(moveSelected(items, ['b'], 'up').map((item) => item.id)).toEqual(['b', 'a', 'c']);
  });

  it('reorders by drag index', () => {
    expect(reorderByIndex(items, 0, 2).map((item) => item.id)).toEqual(['b', 'c', 'a']);
  });
});

describe('csv export', () => {
  it('escapes commas and quotes', () => {
    expect(toCsv(['Name', 'Note'], [['Ada', 'Hello, "world"']])).toBe('Name,Note\nAda,"Hello, ""world"""');
  });
});
