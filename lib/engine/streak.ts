// "Never miss twice." One missed day does not break the chain; two consecutive missed days do.
// Streak length counts days actually done, not calendar days.

/** Local-calendar day key: "2026-11-22". */
export function dayKey(ts: number): string {
  const d = new Date(ts);
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

/** Whole local days between two day keys (b − a). DST-safe via UTC parse of the key. */
export function daysBetween(a: string, b: string): number {
  const pa = Date.UTC(+a.slice(0, 4), +a.slice(5, 7) - 1, +a.slice(8, 10));
  const pb = Date.UTC(+b.slice(0, 4), +b.slice(5, 7) - 1, +b.slice(8, 10));
  return Math.round((pb - pa) / 864e5);
}

export interface StreakResult {
  current: number;
  longest: number;
  doneToday: boolean;
  missedYesterday: boolean; // one more miss resets — shown neutrally, never as a threat
}

export function streak(activeDays: Iterable<string>, today: string): StreakResult {
  const days = [...new Set(activeDays)].filter((d) => daysBetween(d, today) >= 0).sort();
  if (days.length === 0) return { current: 0, longest: 0, doneToday: false, missedYesterday: false };

  let longest = 1;
  let run = 1;
  for (let i = 1; i < days.length; i++) {
    const gap = daysBetween(days[i - 1], days[i]);
    run = gap <= 2 ? run + 1 : 1; // gap 2 = exactly one missed day in between
    longest = Math.max(longest, run);
  }

  const last = days[days.length - 1];
  const sinceLast = daysBetween(last, today);
  // sinceLast 0: done today. 1: yesterday done, today pending. 2: missed yesterday, today pending.
  // 3+: two full days missed → reset.
  const current = sinceLast <= 2 ? run : 0;
  return {
    current,
    longest,
    doneToday: sinceLast === 0,
    missedYesterday: sinceLast === 2,
  };
}

/** After 90 unbroken days — and only then — suggest a second habit. */
export const SECOND_HABIT_DAYS = 90;
