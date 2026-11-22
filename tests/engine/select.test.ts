import { describe, expect, test } from 'vitest';
import { composeSession } from '@/lib/engine/select';
import { DAY_MS } from '@/lib/engine/exposure';
import type { ItemState } from '@/lib/engine/types';
import { mkItem, rng, warm } from './fixtures';

const NOW = Date.UTC(2026, 10, 22);
const theta = { S1: 1.7, S2: 1.7, S3: 1.7, S4: 1.7 }; // bTarget ≈ 0 → band [-0.5, 0.5]

function bank(subjects: string[], per: number) {
  return subjects.flatMap((s) => Array.from({ length: per }, () => mkItem({ subject: s, seedB: 0 })));
}

describe('composeSession', () => {
  test('no subject exceeds 40% of a session when 3+ are unlocked', () => {
    const items = [...bank(['S1'], 40), ...bank(['S2', 'S3'], 6)];
    for (let seed = 1; seed < 20; seed++) {
      const { served } = composeSession({
        size: 18, theta, learnerN: warm(['S1', 'S2', 'S3']), items, state: new Map(),
        now: NOW, unlockedSubjects: ['S1', 'S2', 'S3'], rng: rng(seed),
      });
      const s1 = served.filter((x) => x.item.subject === 'S1').length;
      expect(s1).toBeLessThanOrEqual(Math.floor(18 * 0.4));
    }
  });

  test('due reviews claim up to 60% of slots before new items', () => {
    const items = bank(['S1', 'S2', 'S3'], 20);
    const state = new Map<string, ItemState>();
    for (const i of items) {
      state.set(i.id, {
        itemId: i.id, subject: i.subject, b: 0, n: 1, lastSeenAt: NOW - 30 * DAY_MS, exposures: 1,
        recentCorrect: [],
        fsrs: { dueAt: NOW - DAY_MS, stability: 1, difficulty: 5, elapsedDays: 0, scheduledDays: 1,
          learningSteps: 0, reps: 1, lapses: 0, state: 2, lastReview: NOW - 2 * DAY_MS },
      });
    }
    const { served } = composeSession({
      size: 20, theta, learnerN: warm(['S1', 'S2', 'S3']), items, state, now: NOW,
      unlockedSubjects: ['S1', 'S2', 'S3'], rng: rng(3),
    });
    expect(served.filter((s) => s.kind === 'review').length).toBe(12);
    expect(served.filter((s) => s.kind === 'new').length).toBe(8);
  });

  test('BANK_LOW raised when pool < 1.5x need', () => {
    const items = bank(['S1'], 20);
    const { flags } = composeSession({
      size: 18, theta, learnerN: warm(['S1']), items, state: new Map(), now: NOW, unlockedSubjects: ['S1'],
      rng: rng(1),
    });
    expect(flags).toContain('BANK_LOW');
    const big = composeSession({
      size: 18, theta, learnerN: warm(['S1']), items: bank(['S1'], 60), state: new Map(), now: NOW,
      unlockedSubjects: ['S1'], rng: rng(1),
    });
    expect(big.flags).not.toContain('BANK_LOW');
  });

  test('no item appears twice in one session', () => {
    const items = bank(['S1', 'S2', 'S3'], 10);
    const { served } = composeSession({
      size: 22, theta, learnerN: warm(['S1', 'S2', 'S3']), items, state: new Map(), now: NOW,
      unlockedSubjects: ['S1', 'S2', 'S3'], rng: rng(9),
    });
    const ids = served.map((s) => s.item.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  test('no two items sharing a variantGroup appear in one session', () => {
    const items = [
      ...Array.from({ length: 6 }, (_, k) => mkItem({ subject: 'S1', seedB: 0, variantGroup: `vg${k % 2}` })),
      ...bank(['S1'], 4),
    ];
    const { served } = composeSession({
      size: 10, theta, learnerN: warm(['S1']), items, state: new Map(), now: NOW, unlockedSubjects: ['S1'],
      rng: rng(5),
    });
    const groups = served.map((s) => s.item.variantGroup).filter(Boolean);
    expect(new Set(groups).size).toBe(groups.length);
  });

  test('cooldown: an item seen 3 days ago is not served as new while fresh items exist', () => {
    const items = bank(['S1'], 30);
    const state = new Map<string, ItemState>();
    const seen = items[0];
    state.set(seen.id, {
      itemId: seen.id, subject: 'S1', b: 0, n: 1, lastSeenAt: NOW - 3 * DAY_MS, exposures: 1,
      recentCorrect: [], fsrs: null,
    });
    const { served } = composeSession({
      size: 18, theta, learnerN: warm(['S1']), items, state, now: NOW, unlockedSubjects: ['S1'], rng: rng(2),
    });
    expect(served.map((s) => s.item.id)).not.toContain(seen.id);
  });

  test('shortens the session before repeating, and labels forced repeats "seen before"', () => {
    const items = bank(['S1'], 10);
    const state = new Map<string, ItemState>();
    // 8 of 10 seen yesterday → only 2 eligible even at 7-day cooldown.
    items.slice(0, 8).forEach((i) =>
      state.set(i.id, { itemId: i.id, subject: 'S1', b: 0, n: 1, lastSeenAt: NOW - DAY_MS, exposures: 1,
        recentCorrect: [], fsrs: null }));
    const { served, flags } = composeSession({
      size: 18, theta, learnerN: warm(['S1']), items, state, now: NOW, unlockedSubjects: ['S1'], rng: rng(4),
    });
    expect(flags).toEqual(expect.arrayContaining(['RELAX_BAND', 'RELAX_COOLDOWN_14', 'RELAX_COOLDOWN_7', 'SHORT_SESSION', 'REPEAT_SERVED']));
    expect(served.length).toBe(6); // MIN_SESSION, not 18
    expect(served.filter((s) => s.kind === 'repeat').length).toBe(4);
  });

  test('options are shuffled per serve but the correct answer is kept by id', () => {
    const items = bank(['S1'], 30);
    const { served } = composeSession({
      size: 18, theta, learnerN: warm(['S1']), items, state: new Map(), now: NOW, unlockedSubjects: ['S1'], rng: rng(7),
    });
    const positions = new Set(served.map((s) => s.item.options.findIndex((o) => o.correct)));
    expect(positions.size).toBeGreaterThan(1);
    for (const s of served) expect(s.item.options.find((o) => o.correct)!.id).toBe('a');
  });

  test('cold start: a subject with <10 answers only draws recognition items', () => {
    const items = [
      ...Array.from({ length: 10 }, () => mkItem({ subject: 'S1', band: 'recognition', seedB: -2 })),
      ...Array.from({ length: 10 }, () => mkItem({ subject: 'S1', band: 'adversarial', seedB: 2 })),
    ];
    const { served } = composeSession({
      size: 8, theta: { S1: 0 }, learnerN: { S1: 0 }, items, state: new Map(), now: NOW,
      unlockedSubjects: ['S1'], rng: rng(1),
    });
    expect(served.every((s) => s.item.band === 'recognition')).toBe(true);
  });

  test('never two from the same subject back to back where avoidable', () => {
    const items = bank(['S1', 'S2', 'S3'], 10);
    const { served } = composeSession({
      size: 15, theta, learnerN: warm(['S1', 'S2', 'S3']), items, state: new Map(), now: NOW,
      unlockedSubjects: ['S1', 'S2', 'S3'], rng: rng(11),
    });
    for (let i = 1; i < served.length; i++) expect(served[i].item.subject).not.toBe(served[i - 1].item.subject);
  });
});
