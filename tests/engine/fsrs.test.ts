import { describe, expect, test } from 'vitest';
import { Rating, rate, schedule } from '@/lib/engine/fsrs';

describe('fsrs wrapper', () => {
  test('binary → 4-rating map', () => {
    expect(rate(false, 100, 1000)).toBe(Rating.Again);
    expect(rate(true, 2500, 1000)).toBe(Rating.Hard);
    expect(rate(true, 400, 1000)).toBe(Rating.Easy);
    expect(rate(true, 1000, 1000)).toBe(Rating.Good);
  });
  test('a correct answer schedules into the future; repeated success lengthens intervals', () => {
    const now = Date.UTC(2026, 0, 1);
    const s1 = schedule(null, Rating.Good, now);
    expect(s1.dueAt).toBeGreaterThan(now);
    const s2 = schedule(s1, Rating.Good, s1.dueAt);
    const s3 = schedule(s2, Rating.Good, s2.dueAt);
    expect(s3.dueAt - s2.dueAt).toBeGreaterThan(s2.dueAt - s1.dueAt);
  });
});
