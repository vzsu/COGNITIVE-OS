// Pure state transition for one answered item: Elo + FSRS + exposure bookkeeping.
import { update } from './elo';
import { fresh, QUARTER_MS } from './exposure';
import { rate, schedule } from './fsrs';
import type { Attempt, Item, ItemState, LearnerState } from './types';

export function freshLearner(subject: string): LearnerState {
  return { subject, theta: 0, n: 0, history: [] };
}

export interface AnswerResult {
  attempt: Attempt;
  itemState: ItemState;
  learnerState: LearnerState;
  p: number;
}

export function applyAnswer(args: {
  id: string;
  item: Item;
  itemState?: ItemState;
  learnerState?: LearnerState;
  correct: boolean;
  responseMs: number;
  medianMs: number;
  now: number;
}): AnswerResult {
  const { item, correct, now } = args;
  const s = args.itemState ?? fresh(item);
  const l = args.learnerState ?? freshLearner(item.subject);
  const u = update(l.theta, l.n, s.b, s.n, correct);

  const attempt: Attempt = {
    id: args.id,
    itemId: item.id,
    ts: now,
    correct,
    responseMs: args.responseMs,
    thetaBefore: l.theta,
    bBefore: s.b,
  };
  const recentCorrect = [...s.recentCorrect, ...(correct ? [now] : [])].filter(
    (t) => now - t <= QUARTER_MS,
  );
  const itemState: ItemState = {
    ...s,
    b: u.b,
    n: u.nI,
    lastSeenAt: now,
    exposures: s.exposures + 1,
    recentCorrect,
    fsrs: schedule(s.fsrs, rate(correct, args.responseMs, args.medianMs), now),
  };
  const learnerState: LearnerState = {
    ...l,
    theta: u.theta,
    n: u.nL,
    history: [...l.history, { ts: now, theta: u.theta }].slice(-500),
  };
  return { attempt, itemState, learnerState, p: u.p };
}

/**
 * Disaster recovery: itemState/learnerState are derived. Replay attempts in order
 * through Elo to rebuild b, n and θ. (FSRS is rebuilt with Good/Again only — the
 * median-relative speed rating isn't recoverable exactly.)
 */
export function rebuildState(attempts: Attempt[], items: Item[]) {
  const byId = new Map(items.map((i) => [i.id, i]));
  const itemState = new Map<string, ItemState>();
  const learner = new Map<string, LearnerState>();
  for (const a of [...attempts].sort((x, y) => x.ts - y.ts)) {
    const item = byId.get(a.itemId);
    if (!item) continue;
    const r = applyAnswer({
      id: a.id,
      item,
      itemState: itemState.get(item.id),
      learnerState: learner.get(item.subject),
      correct: a.correct,
      responseMs: a.responseMs,
      medianMs: 0,
      now: a.ts,
    });
    itemState.set(item.id, r.itemState);
    learner.set(item.subject, r.learnerState);
  }
  return { itemState, learner };
}
