import { describe, expect, test } from 'vitest';
import { band, bTarget, K, pCorrect, update } from '@/lib/engine/elo';

describe('elo', () => {
  test('correct answer on a hard item raises theta more than on an easy one', () => {
    const hard = update(0, 5, 2, 5, true);
    const easy = update(0, 5, -2, 5, true);
    expect(hard.theta - 0).toBeGreaterThan(easy.theta - 0);
    expect(easy.theta).toBeGreaterThan(0);
  });

  test('K decays: the 100th update moves theta less than the 1st', () => {
    const first = Math.abs(update(0, 0, 0, 0, true).theta);
    const hundredth = Math.abs(update(0, 99, 0, 0, true).theta);
    expect(hundredth).toBeLessThan(first);
    expect(K(0.6, 0.05, 80)).toBeCloseTo(0.12, 2);
  });

  test('bTarget(0) === -1.7346 (4dp)', () => {
    expect(bTarget(0).toFixed(4)).toBe('-1.7346');
  });

  test('band(theta) yields P in [0.77, 0.90]', () => {
    for (const theta of [-3, 0, 1.5, 4]) {
      const { lo, hi } = band(theta);
      expect(pCorrect(theta, hi)).toBeCloseTo(0.7685, 3);
      expect(pCorrect(theta, lo)).toBeCloseTo(0.9002, 3);
    }
  });

  test('b never drifts beyond [-4, 4]', () => {
    let b = 3.9;
    let n = 0;
    for (let i = 0; i < 500; i++) ({ b, nI: n } = { ...update(10, 0, b, n, false), nI: n + 1 });
    expect(b).toBeLessThanOrEqual(4);
    let b2 = -3.9;
    for (let i = 0; i < 500; i++) b2 = update(-10, 0, b2, 0, true).b;
    expect(b2).toBeGreaterThanOrEqual(-4);
  });

  test('ability and difficulty move in opposite directions off the same surprise', () => {
    const u = update(0, 0, 0, 0, true);
    expect(u.theta).toBeGreaterThan(0);
    expect(u.b).toBeLessThan(0);
  });
});
