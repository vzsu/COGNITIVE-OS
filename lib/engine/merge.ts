// Import is MERGE, not replace. Keyed on id; newest timestamp wins.
// A replace-import is how you lose six months of reps restoring a stale backup.

export function mergeById<T extends { id: string }>(
  existing: T[],
  incoming: T[],
  stamp: (x: T) => number,
): { merged: T[]; added: number; updated: number } {
  const map = new Map(existing.map((x) => [x.id, x]));
  let added = 0;
  let updated = 0;
  for (const x of incoming) {
    const cur = map.get(x.id);
    if (!cur) {
      map.set(x.id, x);
      added++;
    } else if (stamp(x) > stamp(cur)) {
      map.set(x.id, x);
      updated++;
    }
  }
  return { merged: [...map.values()], added, updated };
}
