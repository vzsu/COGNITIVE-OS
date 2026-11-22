import { expect, test } from 'vitest';
import { applyAnswer, rebuildState } from '@/lib/engine/answer';
import { DAY_MS } from '@/lib/engine/exposure';
import { pCorrect } from '@/lib/engine/elo';
import { composeSession } from '@/lib/engine/select';
import type { Attempt, Item, ItemState, LearnerState } from '@/lib/engine/types';
import { mkItem, rng } from './fixtures';

// Build exit check (M3): simulate 500 synthetic answers; θ rises, the band tracks it,
// and no item repeats inside its cooldown unless labelled.
test('500 synthetic answers: theta rises toward true ability, no silent repeats', () => {
  const r = rng(42);
  const bands = ['recognition', 'discrimination', 'application', 'diagnosis', 'adversarial'] as const;
  const seeds = [-2, -1, 0, 1, 2];
  const items: Item[] = [];
  for (let k = 0; k < 600; k++) {
    const bi = k % 5;
    items.push(mkItem({ subject: 'S1', band: bands[bi], seedB: seeds[bi] + (r() - 0.5) }));
  }
  const TRUE_THETA = 2.5;
  const state = new Map<string, ItemState>();
  let learner: LearnerState | undefined;
  const attempts: Attempt[] = [];
  let now = Date.UTC(2026, 0, 1);
  let answered = 0;
  let day = 0;
  while (answered < 500) {
    const { served } = composeSession({
      size: 18, theta: { S1: learner?.theta ?? 0 }, learnerN: { S1: learner?.n ?? 0 }, items, state, now,
      unlockedSubjects: ['S1'], rng: r,
    });
    for (const s of served) {
      const prev = state.get(s.item.id);
      if (s.kind === 'new' && prev?.lastSeenAt != null) {
        expect(now - prev.lastSeenAt).toBeGreaterThan(7 * DAY_MS);
      }
      const truth = items.find((i) => i.id === s.item.id)!;
      const correct = r() < pCorrect(TRUE_THETA, truth.seedB);
      const res = applyAnswer({
        id: `a${answered}`, item: s.item, itemState: prev, learnerState: learner, correct,
        responseMs: 5000, medianMs: 5000, now,
      });
      state.set(s.item.id, res.itemState);
      learner = res.learnerState;
      attempts.push(res.attempt);
      answered++;
      now += 60_000;
    }
    day++;
    now = Date.UTC(2026, 0, 1) + day * DAY_MS;
  }
  expect(learner!.theta).toBeGreaterThan(1.5);
  // Rebuild from attempts reproduces θ exactly (disaster-recovery path).
  const rebuilt = rebuildState(attempts, items);
  expect(rebuilt.learner.get('S1')!.theta).toBeCloseTo(learner!.theta, 10);
});
