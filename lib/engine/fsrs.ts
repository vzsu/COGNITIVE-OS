// Retention scheduling via ts-fsrs (FSRS, Jarrett Ye). Not reimplemented.
import { createEmptyCard, fsrs, generatorParameters, Rating, type Card, type Grade } from 'ts-fsrs';
import type { FsrsState } from './types';

const scheduler = fsrs(generatorParameters({ request_retention: 0.9, enable_fuzz: true }));

export { Rating };

/**
 * MCQs are binary. Map to FSRS's four ratings:
 *   wrong → Again · right & slow (>2× median) → Hard · right & fast (<0.5× median) → Easy · else Good
 */
export function rate(correct: boolean, ms: number, medianMs: number): Grade {
  if (!correct) return Rating.Again;
  if (medianMs > 0 && ms > 2.0 * medianMs) return Rating.Hard;
  if (medianMs > 0 && ms < 0.5 * medianMs) return Rating.Easy;
  return Rating.Good;
}

function toCard(s: FsrsState): Card {
  return {
    due: new Date(s.dueAt),
    stability: s.stability,
    difficulty: s.difficulty,
    elapsed_days: s.elapsedDays,
    scheduled_days: s.scheduledDays,
    learning_steps: s.learningSteps,
    reps: s.reps,
    lapses: s.lapses,
    state: s.state,
    last_review: s.lastReview == null ? undefined : new Date(s.lastReview),
  };
}

function fromCard(c: Card): FsrsState {
  return {
    dueAt: c.due.getTime(),
    stability: c.stability,
    difficulty: c.difficulty,
    elapsedDays: c.elapsed_days,
    scheduledDays: c.scheduled_days,
    learningSteps: c.learning_steps,
    reps: c.reps,
    lapses: c.lapses,
    state: c.state,
    lastReview: c.last_review ? new Date(c.last_review).getTime() : null,
  };
}

export function schedule(prev: FsrsState | null, grade: Grade, now: number): FsrsState {
  const card = prev ? toCard(prev) : createEmptyCard(new Date(now));
  const { card: next } = scheduler.next(card, new Date(now), grade);
  return fromCard(next);
}

/** Regression-day failure: stability reset so the next interval shortens. */
export function resetStability(prev: FsrsState | null, now: number): FsrsState {
  return schedule(prev, Rating.Again, now);
}

export function median(xs: number[]): number {
  if (xs.length === 0) return 0;
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}
