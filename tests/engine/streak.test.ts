import { describe, expect, test } from 'vitest';
import { streak } from '@/lib/engine/streak';

describe('never miss twice', () => {
  test('consecutive days', () => {
    expect(streak(['2026-11-20', '2026-11-21', '2026-11-22'], '2026-11-22')).toMatchObject({ current: 3, longest: 3, doneToday: true });
  });
  test('one missed day does not reset', () => {
    expect(streak(['2026-11-19', '2026-11-21', '2026-11-22'], '2026-11-22').current).toBe(3);
  });
  test('two consecutive missed days reset', () => {
    expect(streak(['2026-11-18', '2026-11-19', '2026-11-22'], '2026-11-22')).toMatchObject({ current: 1, longest: 2 });
  });
  test('today pending after yesterday missed keeps the streak alive', () => {
    expect(streak(['2026-11-19', '2026-11-20'], '2026-11-22')).toMatchObject({ current: 2, missedYesterday: true });
  });
  test('three days since last → reset', () => {
    expect(streak(['2026-11-18', '2026-11-19'], '2026-11-22').current).toBe(0);
  });
  test('works across month boundaries', () => {
    expect(streak(['2026-10-30', '2026-11-01'], '2026-11-01').current).toBe(2);
  });
});
