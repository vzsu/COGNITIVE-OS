// Calendar rules: day type, 8-week block load, fixed ladders, module state.
import { DAY_MS } from './exposure';
import type { Attempt, DayType } from './types';

/** Mon A · Tue B · Wed A · Thu B · Fri A · Sat B (+ long rep) · Sun regression. */
export function dayType(ts: number): DayType {
  const dow = new Date(ts).getDay(); // 0 = Sun
  if (dow === 0) return 'regression';
  return dow % 2 === 1 ? 'A' : 'B';
}

/** Drill load per week of the 8-week block. Weeks 4 and 8 are deloads — no override. */
export const BLOCK_LOAD = [16, 18, 20, 12, 18, 20, 22, 12];
export const DELOAD_WEEKS = new Set([4, 8]);

export function blockWeek(blockStart: number, now: number): number {
  const w = Math.floor((now - blockStart) / (7 * DAY_MS)) + 1;
  return ((Math.max(1, w) - 1) % 8) + 1;
}

export function drillSize(week: number, type: DayType): number {
  const load = BLOCK_LOAD[week - 1] ?? 16;
  if (type === 'B') return Math.min(load, 12); // Day B: 10–12, review-weighted
  if (type === 'regression') return 15;
  return load;
}

export const isDeload = (week: number) => DELOAD_WEEKS.has(week);

export interface Block {
  name: string;
  minutes: number;
  href: string;
}

export function dayBlocks(type: DayType): Block[] {
  if (type === 'A')
    return [
      { name: 'Palace walk', minutes: 3, href: '/palace' },
      { name: 'Adaptive drill', minutes: 10, href: '/drill' },
      { name: 'Concept card', minutes: 4, href: '/learn' },
      { name: 'Palace encode', minutes: 7, href: '/palace' },
      { name: 'Daily Rep', minutes: 5, href: '/rep' },
      { name: 'Resolve + log', minutes: 3, href: '/' },
      { name: 'Shutdown', minutes: 3, href: '/' },
    ];
  if (type === 'B')
    return [
      { name: 'Palace walk', minutes: 3, href: '/palace' },
      { name: 'Adaptive drill', minutes: 7, href: '/drill' },
      { name: 'Case study', minutes: 15, href: '/case' },
      { name: 'Daily Rep', minutes: 5, href: '/rep' },
      { name: 'Resolve + log', minutes: 3, href: '/' },
      { name: 'Shutdown', minutes: 2, href: '/' },
    ];
  return [
    { name: 'Regression drill', minutes: 5, href: '/drill' },
    { name: 'Full palace walk', minutes: 5, href: '/palace' },
    { name: 'Weekly review', minutes: 5, href: '/review' },
    { name: 'Daily Rep', minutes: 5, href: '/rep' },
  ];
}

export const OVERRUN_MS = 45 * 60 * 1000;

/** Fixed ladders — conventions, not results. */
export const CASE_LADDER_DAYS = [7, 21, 60];
export const PALACE_LADDER_DAYS = [1, 2, 4, 7, 14, 30];
export const CASE_LOCK_MS = 24 * 60 * 60 * 1000;
export const PALACE_REST_DAYS = 14;

/** Next palace walk due, from the encode time and walks done so far. null = ladder complete. */
export function nextWalkDue(encodedAt: number, walksDone: number): number | null {
  const d = PALACE_LADDER_DAYS[walksDone];
  return d == null ? null : encodedAt + d * DAY_MS;
}

export type ModuleStatus = 'learning' | 'passed' | 'decayed';

/** Last 30 attempts only — lifetime accuracy hides decay. */
export function moduleStatus(attemptsNewestLast: Attempt[], wasPassed: boolean): {
  status: ModuleStatus;
  accuracy: number | null;
  n: number;
} {
  const last = attemptsNewestLast.slice(-30);
  const n = last.length;
  const accuracy = n ? last.filter((a) => a.correct).length / n : null;
  if (n < 30) return { status: wasPassed ? 'passed' : 'learning', accuracy, n };
  if (accuracy! >= 0.8) return { status: 'passed', accuracy, n };
  if (wasPassed && accuracy! < 0.7) return { status: 'decayed', accuracy, n };
  return { status: wasPassed ? 'passed' : 'learning', accuracy, n };
}
