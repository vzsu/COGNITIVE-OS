'use client';
import { useLiveQuery } from 'dexie-react-hooks';
import { useEffect, useState } from 'react';
import { dayKey, streak } from '../engine/streak';
import { getDB } from '../store/db';
import { getSettings, DEFAULTS, type Settings } from '../store/settings';

export const useReps = () => useLiveQuery(() => getDB().reps.orderBy('date').reverse().toArray(), []);
export const useSessions = () => useLiveQuery(() => getDB().sessions.toArray(), []);
export const useSettings = (): Settings | undefined => useLiveQuery(() => getSettings(), []);
export const useSettingsOrDefault = (): Settings => useSettings() ?? DEFAULTS;

/** Re-render every `ms` so time-based UI (locks, queues) stays current. */
export function useNow(ms = 30_000) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), ms);
    return () => clearInterval(t);
  }, [ms]);
  return now;
}

/** A day counts if you logged a rep, drilled, or wrote the shutdown line. */
export function useStreak(now: number) {
  const reps = useReps();
  const sessions = useSessions();
  if (!reps || !sessions) return null;
  const days = [
    ...reps.map((r) => dayKey(r.date)),
    ...sessions.filter((s) => s.itemsServed.length > 0 || s.shutdownNote.trim()).map((s) => dayKey(s.date)),
  ];
  return streak(days, dayKey(now));
}
