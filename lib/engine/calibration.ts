// Brier score + Murphy decomposition + band table + computed verdict.
// Brier, Monthly Weather Review 78(1):1–3 (1950).
// Murphy, Journal of Applied Meteorology 12(4):595–600 (1973).
import type { Rep, Stakes } from './types';

export const MIN_RESOLVED = 10;
export const MIN_BAND_N = 8;

export interface Forecast {
  p: number; // 0.50–0.99
  o: 0 | 1;
}

export function toForecasts(reps: Rep[]): Forecast[] {
  return reps
    .filter((r) => r.outcome === 'right' || r.outcome === 'wrong')
    .map((r) => ({ p: r.confidence / 100, o: r.outcome === 'right' ? 1 : 0 }));
}

export function brier(fs: Forecast[]): number | null {
  if (fs.length === 0) return null;
  return fs.reduce((s, f) => s + (f.p - f.o) ** 2, 0) / fs.length;
}

export interface Decomposition {
  brier: number;
  reliability: number; // lower is better
  resolution: number; // higher is better
  uncertainty: number; // base-rate variance, not under your control
  baseRate: number;
}

/**
 * Murphy's partition, binned on each distinct stated probability. Confidence is an
 * integer 50–99, so every forecast in a bin is identical and BS = REL − RES + UNC exactly.
 */
export function decompose(fs: Forecast[]): Decomposition | null {
  const n = fs.length;
  if (n === 0) return null;
  const baseRate = fs.reduce((s, f) => s + f.o, 0) / n;
  const bins = new Map<number, { n: number; hits: number }>();
  for (const f of fs) {
    const key = Math.round(f.p * 100);
    const b = bins.get(key) ?? { n: 0, hits: 0 };
    b.n++;
    b.hits += f.o;
    bins.set(key, b);
  }
  let rel = 0;
  let res = 0;
  for (const [key, b] of bins) {
    const p = key / 100;
    const obar = b.hits / b.n;
    rel += b.n * (p - obar) ** 2;
    res += b.n * (obar - baseRate) ** 2;
  }
  return {
    brier: brier(fs)!,
    reliability: rel / n,
    resolution: res / n,
    uncertainty: baseRate * (1 - baseRate),
    baseRate,
  };
}

export interface BandRow {
  lo: number;
  hi: number;
  mid: number;
  n: number;
  actual: number | null; // % that came true
  gap: number | null; // actual − mid
  meanStated: number | null;
  thin: boolean;
}

export const BAND_EDGES: [number, number][] = [
  [50, 59],
  [60, 69],
  [70, 79],
  [80, 89],
  [90, 99],
];

export function bandTable(fs: Forecast[]): BandRow[] {
  return BAND_EDGES.map(([lo, hi]) => {
    const inBand = fs.filter((f) => {
      const c = Math.round(f.p * 100);
      return c >= lo && c <= hi;
    });
    const n = inBand.length;
    const mid = (lo + hi + 1) / 2;
    const actual = n ? (100 * inBand.reduce((s, f) => s + f.o, 0)) / n : null;
    const meanStated = n ? (100 * inBand.reduce((s, f) => s + f.p, 0)) / n : null;
    return {
      lo,
      hi,
      mid,
      n,
      actual,
      gap: actual == null ? null : actual - mid,
      meanStated,
      thin: n < MIN_BAND_N,
    };
  });
}

/** Computed from your data, never hardcoded (a hardcoded verdict is the Forer effect). */
export function verdict(bands: BandRow[], totalResolved: number): string {
  if (totalResolved < MIN_RESOLVED)
    return `${totalResolved} resolved. Need ${MIN_RESOLVED} before this means anything.`;
  const scored = bands.filter((b) => b.n >= MIN_BAND_N && b.actual != null);
  if (scored.length === 0) return `${totalResolved} resolved, but no band has ${MIN_BAND_N} yet. Keep going.`;
  const worst = scored.reduce((a, b) =>
    Math.abs(b.actual! - b.mid) > Math.abs(a.actual! - a.mid) ? b : a,
  );
  if (Math.abs(worst.actual! - worst.mid) < 8)
    return 'Calibrated within 8 points across every band with enough data. Nothing to fix here.';
  const dir = worst.actual! < worst.mid ? 'overconfident' : 'underconfident';
  return `At ${worst.mid}% you're right ${Math.round(worst.actual!)}% of the time. You're ${dir} in that band.`;
}

export function brierByStakes(reps: Rep[]): Record<Stakes, { n: number; brier: number | null }> {
  const out = {} as Record<Stakes, { n: number; brier: number | null }>;
  for (const s of ['low', 'med', 'high'] as Stakes[]) {
    const fs = toForecasts(reps.filter((r) => r.stakes === s));
    out[s] = { n: fs.length, brier: brier(fs) };
  }
  return out;
}

export interface CalibrationReport {
  resolvedCount: number; // right + wrong
  cantTellCount: number;
  cantTellRate: number | null; // of all resolved incl. can't-tell
  externalResolverShare: number | null; // of right+wrong
  gated: boolean; // < MIN_RESOLVED → text only
  decomposition: Decomposition | null;
  bands: BandRow[];
  verdict: string;
  byStakes: Record<Stakes, { n: number; brier: number | null }>;
  highStakesResolved: number;
  banners: string[];
}

export function calibrationReport(reps: Rep[]): CalibrationReport {
  const resolvedAll = reps.filter((r) => r.outcome != null);
  const scorable = resolvedAll.filter((r) => r.outcome !== 'cant_tell');
  const fs = toForecasts(scorable);
  const cantTellCount = resolvedAll.length - scorable.length;
  const cantTellRate = resolvedAll.length ? cantTellCount / resolvedAll.length : null;
  const externalResolverShare = scorable.length
    ? scorable.filter((r) => r.resolverType === 'external').length / scorable.length
    : null;
  const bands = bandTable(fs);
  const byStakes = brierByStakes(scorable);

  const banners: string[] = [];
  if (cantTellRate != null && resolvedAll.length >= MIN_RESOLVED && cantTellRate > 0.25)
    banners.push(
      `${Math.round(cantTellRate * 100)}% of your reps resolve as can't-tell. Your inferences aren't falsifiable — see S1 C5.`,
    );
  if (externalResolverShare != null && scorable.length >= MIN_RESOLVED && externalResolverShare < 0.5)
    banners.push(
      "Under half your reps were resolved by an external fact. You're mostly scoring your own impressions.",
    );

  return {
    resolvedCount: fs.length,
    cantTellCount,
    cantTellRate,
    externalResolverShare,
    gated: fs.length < MIN_RESOLVED,
    decomposition: fs.length >= MIN_RESOLVED ? decompose(fs) : null,
    bands,
    verdict: verdict(bands, fs.length),
    byStakes,
    highStakesResolved: byStakes.high.n,
    banners,
  };
}
