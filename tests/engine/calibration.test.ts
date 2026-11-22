import { describe, expect, test } from 'vitest';
import { bandTable, brier, calibrationReport, decompose, verdict, type Forecast } from '@/lib/engine/calibration';
import type { Rep } from '@/lib/engine/types';

const f = (p: number, o: 0 | 1): Forecast => ({ p, o });

function rep(conf: number, outcome: Rep['outcome'], extra: Partial<Rep> = {}): Rep {
  return {
    id: Math.random().toString(36), date: 0, who: 'x', obs: ['a', 'b', 'c'], inference: 'i',
    confidence: conf, checkBy: 0, stakes: 'med', resolverType: 'external', outcome, resolvedAt: 1,
    updates: [], adjectiveFlags: [], updatedAt: 0, ...extra,
  };
}

describe('brier', () => {
  test('hand-worked: (0.8,1),(0.6,0),(0.9,1),(0.7,0) → 0.225', () => {
    // (0.04 + 0.36 + 0.01 + 0.49) / 4 = 0.225
    expect(brier([f(0.8, 1), f(0.6, 0), f(0.9, 1), f(0.7, 0)])).toBeCloseTo(0.225, 10);
  });
  test('saying 50% to everything scores 0.25', () => {
    expect(brier([f(0.5, 1), f(0.5, 0), f(0.5, 1)])).toBeCloseTo(0.25, 10);
  });
});

describe('Murphy decomposition', () => {
  test('exact when every forecast in a band is identical', () => {
    const fs = [f(0.6, 1), f(0.6, 0), f(0.6, 1), f(0.9, 1), f(0.9, 1), f(0.9, 0), f(0.7, 0), f(0.7, 1)];
    const d = decompose(fs)!;
    expect(d.reliability - d.resolution + d.uncertainty).toBeCloseTo(d.brier, 12);
    expect(d.residual).toBeCloseTo(0, 12);
  });
  test('hand-worked values', () => {
    // band 60s: n=2, obar=0.5 ; band 90s: n=2, obar=1 ; base rate 0.75
    const d = decompose([f(0.6, 1), f(0.6, 0), f(0.9, 1), f(0.9, 1)])!;
    expect(d.uncertainty).toBeCloseTo(0.1875, 10);
    expect(d.reliability).toBeCloseTo((2 * 0.01 + 2 * 0.01) / 4, 10); // 0.01
    expect(d.resolution).toBeCloseTo((2 * 0.0625 + 2 * 0.0625) / 4, 10); // 0.0625
  });
  test('sparse distinct confidences do NOT collapse into reliability = Brier', () => {
    const confs = [85, 88, 82, 86, 84, 87, 81, 89, 65, 62, 72, 55, 92, 95];
    const fs = confs.map((c, i) => f(c / 100, (i % 3 ? 1 : 0) as 0 | 1));
    const d = decompose(fs)!;
    expect(d.reliability).toBeLessThan(d.brier - 0.05);
    expect(Math.abs(d.residual)).toBeLessThan(0.01);
  });
  test('hedging everything to 60% gives near-zero resolution', () => {
    const fs = Array.from({ length: 20 }, (_, i) => f(0.6, (i % 5 < 3 ? 1 : 0) as 0 | 1));
    expect(decompose(fs)!.resolution).toBeCloseTo(0, 10);
  });
});

describe('verdict', () => {
  test('gated below 10', () => {
    expect(verdict(bandTable([]), 7)).toBe('7 resolved. Need 10 before this means anything.');
  });
  test('no band with 8 yet', () => {
    const fs = Array.from({ length: 10 }, (_, i) => f(i < 5 ? 0.55 : 0.95, 1));
    expect(verdict(bandTable(fs), 10)).toBe("10 resolved, but no band has 8 yet. Keep going.");
  });
  test('computed overconfidence in the worst band', () => {
    // 10 at 85%, 6 right → 60% actual vs 85 mid
    const fs = Array.from({ length: 10 }, (_, i) => f(0.85, (i < 6 ? 1 : 0) as 0 | 1));
    expect(verdict(bandTable(fs), 10)).toBe("At 85% you're right 60% of the time. You're overconfident in that band.");
  });
  test('calibrated', () => {
    const fs = Array.from({ length: 10 }, (_, i) => f(0.75, (i < 8 ? 1 : 0) as 0 | 1)); // 80 vs 75
    expect(verdict(bandTable(fs), 10)).toMatch(/^Calibrated within 8 points/);
  });
});

describe('calibrationReport', () => {
  test("can't-tell is excluded from scoring and counted separately", () => {
    const reps = [...Array.from({ length: 10 }, () => rep(70, 'right')), rep(90, 'cant_tell')];
    const r = calibrationReport(reps);
    expect(r.resolvedCount).toBe(10);
    expect(r.cantTellCount).toBe(1);
    expect(r.gated).toBe(false);
  });
  test('banners: high can\'t-tell rate and low external share', () => {
    const reps = [
      ...Array.from({ length: 10 }, () => rep(70, 'right', { resolverType: 'self' })),
      ...Array.from({ length: 5 }, () => rep(70, 'cant_tell')),
    ];
    const r = calibrationReport(reps);
    expect(r.banners.some((b) => b.includes("can't-tell"))).toBe(true);
    expect(r.banners.some((b) => b.includes('external fact'))).toBe(true);
  });
  test('thin bands flagged under n=8', () => {
    const rows = bandTable(Array.from({ length: 7 }, () => f(0.65, 1)));
    expect(rows[1].n).toBe(7);
    expect(rows[1].thin).toBe(true);
  });
});
