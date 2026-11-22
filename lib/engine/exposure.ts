// Non-repetition layers 1–3 and 6: cooldown, variant groups, exposure cap, relaxation ladder.
import { band } from './elo';
import type { Item, ItemState } from './types';

export const DAY_MS = 864e5;
export const DEFAULT_COOLDOWN_DAYS = 21;
export const MAX_EXPOSURES_PER_QUARTER = 4;
export const QUARTER_MS = 90 * DAY_MS;
/** First N answers in a subject come from the recognition band only (cold start). */
export const COLD_START_N = 10;

export function fresh(item: Item): ItemState {
  return {
    itemId: item.id,
    subject: item.subject,
    b: item.seedB,
    n: 0,
    lastSeenAt: null,
    exposures: 0,
    recentCorrect: [],
    fsrs: null,
  };
}

export const cooled = (s: ItemState, now: number, cooldownDays = DEFAULT_COOLDOWN_DAYS) =>
  s.lastSeenAt === null || now - s.lastSeenAt > cooldownDays * DAY_MS;

/** Correct answers in the last 90 days. */
export const quarterExposures = (s: ItemState, now: number) =>
  s.recentCorrect.filter((t) => now - t <= QUARTER_MS).length;

export function buildGroups(items: Item[]): Map<string, Item[]> {
  const g = new Map<string, Item[]>();
  for (const i of items) {
    if (!i.variantGroup) continue;
    const arr = g.get(i.variantGroup) ?? [];
    arr.push(i);
    g.set(i.variantGroup, arr);
  }
  return g;
}

/** The whole variant group shares one cooldown. */
export function groupCooled(
  item: Item,
  state: Map<string, ItemState>,
  groups: Map<string, Item[]>,
  now: number,
  cooldownDays = DEFAULT_COOLDOWN_DAYS,
) {
  if (!item.variantGroup) return true;
  return (groups.get(item.variantGroup) ?? [item]).every((i) =>
    cooled(state.get(i.id) ?? fresh(i), now, cooldownDays),
  );
}

export interface EligibleInput {
  items: Item[];
  state: Map<string, ItemState>;
  theta: Record<string, number>;
  learnerN?: Record<string, number>;
  now: number;
  cooldownDays?: number;
  exclude?: Set<string>;
}

interface Tier {
  pad: number;
  cd: number;
  tag?: string;
}

/**
 * Relaxation ladder (fixed order, every step logged):
 *   RELAX_BAND → RELAX_COOLDOWN_14 → RELAX_COOLDOWN_7.
 * SHORT_SESSION and REPEAT_SERVED are decided by the session composer.
 * `minPool` lets the composer ask for "enough" items, not just "any".
 */
export function eligible(input: EligibleInput, minPool = 1): { pool: Item[]; relaxations: string[] } {
  const { items, state, theta, now } = input;
  const baseCd = input.cooldownDays ?? DEFAULT_COOLDOWN_DAYS;
  const learnerN = input.learnerN ?? {};
  const exclude = input.exclude ?? new Set<string>();
  const groups = buildGroups(items);

  const tiers: Tier[] = [
    { pad: 0, cd: baseCd },
    { pad: 0.6, cd: baseCd, tag: 'RELAX_BAND' },
  ];
  if (baseCd > 14) tiers.push({ pad: 0.6, cd: 14, tag: 'RELAX_COOLDOWN_14' });
  if (baseCd > 7) tiers.push({ pad: 0.6, cd: 7, tag: 'RELAX_COOLDOWN_7' });

  // Cold start: a subject with < COLD_START_N answers only draws recognition items,
  // and band targeting is skipped (θ means nothing yet).
  const coldSubjects = new Set<string>();
  for (const i of items) if ((learnerN[i.subject] ?? 0) < COLD_START_N) coldSubjects.add(i.subject);
  const hasRecognition = new Set(items.filter((i) => i.band === 'recognition').map((i) => i.subject));

  const relax: string[] = [];
  let best: Item[] = [];
  for (const t of tiers) {
    if (t.tag) relax.push(t.tag);
    const pool = items.filter((i) => {
      if (exclude.has(i.id)) return false;
      const s = state.get(i.id) ?? fresh(i);
      const cold = coldSubjects.has(i.subject);
      if (cold && hasRecognition.has(i.subject)) {
        if (i.band !== 'recognition') return false;
      } else {
        const { lo, hi } = band(theta[i.subject] ?? 0);
        if (s.b < lo - t.pad || s.b > hi + t.pad) return false;
      }
      return (
        cooled(s, now, t.cd) &&
        groupCooled(i, state, groups, now, t.cd) &&
        quarterExposures(s, now) < MAX_EXPOSURES_PER_QUARTER
      );
    });
    best = pool;
    if (pool.length >= minPool) return { pool, relaxations: relax };
  }
  if (best.length === 0) return { pool: [], relaxations: [...relax, 'EXHAUSTED'] };
  return { pool: best, relaxations: relax };
}

export type BankHealth =
  | { level: 'ok' }
  | { level: 'thin' | 'low'; msg: string };

export function bankHealth(pool: number, sessionSize: number): BankHealth {
  const ratio = sessionSize > 0 ? pool / sessionSize : Infinity;
  if (ratio >= 3) return { level: 'ok' };
  if (ratio >= 1.5)
    return { level: 'thin', msg: 'Item bank getting thin. Generate the next module soon.' };
  return {
    level: 'low',
    msg: 'Item bank low — the engine is relaxing its rules to fill sessions. Generate more.',
  };
}
