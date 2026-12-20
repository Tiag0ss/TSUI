import { describe, expect, it } from 'vitest';
import {
  applyDateDigit,
  applyTimeDigit,
  commitDateParts,
  datePartsToIso,
  incrementDateParts,
  isoToDateParts,
  timePartsToValue,
  timeToParts,
} from '../src/date/field';

describe('date field helpers', () => {
  it('round-trips ISO dates through segmented parts', () => {
    expect(isoToDateParts('2026-12-19')).toEqual({ day: 19, month: 12, year: 2026 });
    expect(datePartsToIso({ day: 19, month: 12, year: 2026 })).toBe('2026-12-19');
    expect(datePartsToIso({ day: 31, month: 2, year: 2026 })).toBe('');
  });

  it('rejects dates outside min and max', () => {
    expect(commitDateParts({ day: 19, month: 12, year: 2026 }, '2026-12-20')).toBe('');
    expect(commitDateParts({ day: 19, month: 12, year: 2026 }, undefined, '2026-12-18')).toBe('');
    expect(commitDateParts({ day: 19, month: 12, year: 2026 }, '2026-12-01', '2026-12-31')).toBe('2026-12-19');
    expect(commitDateParts({ day: 25, month: 0, year: 2026 })).toBe('');
    expect(commitDateParts({ day: 0, month: 12, year: 2026 })).toBe('');
  });

  it('types digits into the active date section', () => {
    const first = applyDateDigit({ day: null, month: null, year: null }, 'day', 1, '');
    expect(first.parts.day).toBe(1);
    expect(first.advance).toBe(false);
    const second = applyDateDigit(first.parts, 'day', 9, first.buffer);
    expect(second.parts.day).toBe(19);
    expect(second.advance).toBe(true);
    const zero = applyDateDigit({ day: 19, month: 12, year: 2026 }, 'day', 0, '');
    expect(zero.parts.day).toBe(0);
    expect(zero.advance).toBe(false);
    const fifth = applyDateDigit(zero.parts, 'day', 5, zero.buffer);
    expect(fifth.parts.day).toBe(5);
    expect(fifth.advance).toBe(true);
    const tens = applyDateDigit({ day: 19, month: 12, year: 2026 }, 'day', 2, '');
    expect(applyDateDigit(tens.parts, 'day', 5, tens.buffer).parts.day).toBe(25);
  });

  it('increments month and clamps the day', () => {
    expect(incrementDateParts({ day: 31, month: 1, year: 2026 }, 'month', 1)).toEqual({ day: 28, month: 2, year: 2026 });
  });

  it('round-trips time parts', () => {
    expect(timeToParts('09:30')).toEqual({ hours: 9, minutes: 30 });
    expect(timePartsToValue({ hours: 9, minutes: 30 })).toBe('09:30');
    const typed = applyTimeDigit({ hours: null, minutes: null }, 'hours', 1, '');
    expect(typed.advance).toBe(false);
    expect(applyTimeDigit(typed.parts, 'hours', 8, typed.buffer).parts.hours).toBe(18);
  });
});
