// Session composition: FSRS reviews first (≤60%), then Elo-targeted new items,
// interleaved across subjects (≤40% per subject once 3+ are unlocked).
// Rohrer & Taylor, Applied Cognitive Psychology 21(9):1209–1224 (2007).
import { bTarget, DEFAULT_TARGET_P } from './elo';
import { eligible, fresh } from './exposure';
import type { Item, ItemOption, ItemState } from './types';

export const REVIEW_SHARE = 0.6;
export const MAX_SHARE_PER_SUBJECT = 0.4;
export const MIN_SUBJECTS = 3;
/** Below this, the composer would rather serve labelled repeats than a near-empty session. */
export const MIN_SESSION = 6;

export type ServeKind = 'review' | 'new' | 'repeat';

export interface ServedItem {
  item: Item; // options already shuffled
  kind: ServeKind;
}

export interface ComposeInput {
  size: number;
  theta: Record<string, number>;
  learnerN?: Record<string, number>;
  items: Item[];
  state: Map<string, ItemState>;
  now: number;
  unlockedSubjects: string[];
  cooldownDays?: number;
  targetP?: number;
  rng?: () => number;
}

export function shuffle<T>(xs: T[], rng: () => number = Math.random): T[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function shuffleOptions(item: Item, rng: () => number = Math.random): Item {
  return { ...item, options: shuffle<ItemOption>(item.options, rng) };
}

/** Never two from the same subject back to back where avoidable. */
export function shuffleInterleaved<T extends { item: Item }>(xs: T[], rng: () => number = Math.random): T[] {
  const bySubject = new Map<string, T[]>();
  for (const x of shuffle(xs, rng)) {
    const arr = bySubject.get(x.item.subject) ?? [];
    arr.push(x);
    bySubject.set(x.item.subject, arr);
  }
  const out: T[] = [];
  let last: string | null = null;
  while (out.length < xs.length) {
    const candidates = [...bySubject.entries()].filter(([, v]) => v.length > 0);
    // Prefer the subject with the most remaining that isn't the last one served.
    candidates.sort((a, b) => b[1].length - a[1].length);
    const pick = candidates.find(([s]) => s !== last) ?? candidates[0];
    out.push(pick[1].shift()!);
    last = pick[0];
  }
  return out;
}

export function composeSession(input: ComposeInput): { served: ServedItem[]; flags: string[] } {
  const rng = input.rng ?? Math.random;
  const { size, now } = input;
  const targetP = input.targetP ?? DEFAULT_TARGET_P;
  const unlocked = new Set(input.unlockedSubjects);
  const items = input.items.filter((i) => unlocked.has(i.subject));
  const flags: string[] = [];

  const quotaOn = unlocked.size >= MIN_SUBJECTS;
  const perSubjectCap = quotaOn ? Math.floor(size * MAX_SHARE_PER_SUBJECT) : Infinity;
  const subjectCount = new Map<string, number>();
  const usedGroups = new Set<string>();
  const usedIds = new Set<string>();

  const canTake = (i: Item) =>
    !usedIds.has(i.id) &&
    (!i.variantGroup || !usedGroups.has(i.variantGroup)) &&
    (subjectCount.get(i.subject) ?? 0) < perSubjectCap;
  const take = (i: Item) => {
    usedIds.add(i.id);
    if (i.variantGroup) usedGroups.add(i.variantGroup);
    subjectCount.set(i.subject, (subjectCount.get(i.subject) ?? 0) + 1);
  };

  // 1. REVIEWS FIRST — FSRS-due items claim up to 60% of the session.
  const dueAt = (i: Item) => input.state.get(i.id)?.fsrs?.dueAt ?? null;
  const due = items
    .filter((i) => {
      const d = dueAt(i);
      return d != null && d <= now;
    })
    .sort((a, b) => dueAt(a)! - dueAt(b)!);
  const reviewCap = Math.floor(size * REVIEW_SHARE);
  const reviews: ServedItem[] = [];
  for (const i of due) {
    if (reviews.length >= reviewCap) break;
    if (!canTake(i)) continue;
    take(i);
    reviews.push({ item: i, kind: 'review' });
  }

  // 2. NEW ITEMS fill the rest, from the eligible pool.
  const need = size - reviews.length;
  const { pool, relaxations } = eligible(
    {
      items,
      state: input.state,
      theta: input.theta,
      learnerN: input.learnerN,
      now,
      cooldownDays: input.cooldownDays,
      exclude: usedIds,
    },
    need,
  );
  flags.push(...relaxations);
  if (pool.length < need * 1.5) flags.push('BANK_LOW');

  // Round-robin over subjects; within a subject, take the item whose live b is
  // closest to that subject's own bTarget(θ_subject).
  const bySubject = new Map<string, Item[]>();
  for (const i of shuffle(pool, rng)) {
    const arr = bySubject.get(i.subject) ?? [];
    arr.push(i);
    bySubject.set(i.subject, arr);
  }
  for (const [s, arr] of bySubject) {
    const target = bTarget(input.theta[s] ?? 0, targetP);
    const b = (i: Item) => (input.state.get(i.id) ?? fresh(i)).b;
    arr.sort((x, y) => Math.abs(b(x) - target) - Math.abs(b(y) - target));
  }
  const picked: ServedItem[] = [];
  const subjects = shuffle([...bySubject.keys()], rng);
  let progress = true;
  while (picked.length < need && progress) {
    progress = false;
    for (const s of subjects) {
      if (picked.length >= need) break;
      const arr = bySubject.get(s)!;
      while (arr.length > 0 && !canTake(arr[0])) arr.shift();
      if (arr.length === 0) continue;
      const i = arr.shift()!;
      take(i);
      picked.push({ item: i, kind: 'new' });
      progress = true;
    }
  }

  let served = [...reviews, ...picked];

  // 3. Step 4 before step 5: shorten the session rather than repeat.
  if (served.length < size) {
    flags.push('SHORT_SESSION');
    const floor = Math.min(size, MIN_SESSION);
    if (served.length < floor) {
      // Step 5 — only now allow a repeat, labelled "seen before". Oldest-seen first.
      const lastSeen = (i: Item) => input.state.get(i.id)?.lastSeenAt ?? 0;
      const repeats = items
        .filter((i) => canTake(i))
        .sort((a, b) => lastSeen(a) - lastSeen(b));
      let added = 0;
      for (const i of repeats) {
        if (served.length >= floor) break;
        if (!canTake(i)) continue;
        take(i);
        // An out-of-band item never seen before is a stretch, not a repeat.
        const seen = input.state.get(i.id)?.lastSeenAt != null;
        served.push({ item: i, kind: seen ? 'repeat' : 'new' });
        if (seen) added++;
      }
      if (added > 0) flags.push('REPEAT_SERVED');
    }
  }

  served = shuffleInterleaved(served, rng).map((s) => ({ ...s, item: shuffleOptions(s.item, rng) }));
  return { served, flags: [...new Set(flags)] };
}
