# Non-repetition — never serve the same question twice

Your explicit requirement: *"where it doesn't give me the same questions."*

Six layers. Each catches what the one above misses.

---

## Layer 1 — Hard cooldown

An item cannot be served again within `cooldownDays` of its last appearance, **except** when FSRS has it genuinely due (a review you need is not a repeat you resent).

```ts
const COOLDOWN_DAYS = 21;
const cooled = (s: ItemState, now: number) =>
  s.lastSeenAt === null || now - s.lastSeenAt > COOLDOWN_DAYS * 864e5;
```

---

## Layer 2 — Variant groups (the layer most apps skip)

Two items can be different strings and the same question. Serve both in a week and the second is free — you're pattern-matching your own memory of last Tuesday, not reasoning.

Items that paraphrase each other share a `variantGroup`. **The whole group shares one cooldown**, and no two members ever appear in the same session.

```ts
function groupCooled(item: Item, state: Map<string, ItemState>, items: Item[], now: number) {
  if (!item.variantGroup) return true;
  return items
    .filter(i => i.variantGroup === item.variantGroup)
    .every(i => cooled(state.get(i.id) ?? fresh(i), now));
}
```

Groups are assigned by the author and caught by the lint's cosine-similarity check (>0.85 on stems → flagged for grouping). See `04-TESTING/02`.

---

## Layer 3 — Exposure cap

```ts
const MAX_EXPOSURES_PER_QUARTER = 4;
```

An item answered correctly four times in 90 days has taught you what it has to teach. It stays in the FSRS schedule if stability says so, but it stops being drawn as *new*. Lifetime `exposures` is tracked so you can spot bank items being over-worked.

The formal version of this is Sympson–Hetter exposure control, a probabilistic gate used in computerised adaptive testing to stop high-information items being over-exposed across examinees (Sympson & Hetter, *Proceedings of the 27th Annual Meeting of the Military Testing Association*, 1985). With a single user and no test-security concern, the simple counter is sufficient.

---

## Layer 4 — Option shuffling

Options are shuffled per serve. The correct answer is stored by **option id**, never by index.

```ts
const served = { ...item, options: shuffle(item.options) };
```

Without this you eventually learn "it's the second one" for items you've seen before — positional memory masquerading as knowledge. This matters most for the review items FSRS legitimately brings back.

---

## Layer 5 — Interleaving quota

Max 40% from one subject; min 3 subjects when 3+ are unlocked. Covered in `03-adaptive-engine.md`. It belongs on this list because a session drawn 90% from one module *feels* repetitive even when no item literally repeats.

---

## Layer 6 — Graceful degradation, logged

When the eligible pool runs dry — which **will** happen in week 1 with two modules built — relax constraints in this fixed order, logging every step:

| Step | Relax | Logged as |
|---|---|---|
| 1 | Widen band to `[θ − 2.8, θ − 0.8]` → P ∈ [0.69, 0.94] | `RELAX_BAND` |
| 2 | Cooldown 21d → 14d | `RELAX_COOLDOWN_14` |
| 3 | Cooldown 14d → 7d | `RELAX_COOLDOWN_7` |
| 4 | Shorten the session instead of repeating | `SHORT_SESSION` |
| 5 | Only now: allow a repeat, marked **"seen before"** in the UI | `REPEAT_SERVED` |

**Step 4 before step 5 is the important ordering.** A 12-item session is better than an 18-item session with 6 repeats. Repeating silently is what teaches you to stop trusting the app.

```ts
export function eligible(items, state, theta, now): { pool: Item[]; relaxations: string[] } {
  const relax: string[] = [];
  const tiers = [
    { pad: 0,   cd: 21 },
    { pad: 0.6, cd: 21, tag: 'RELAX_BAND' },
    { pad: 0.6, cd: 14, tag: 'RELAX_COOLDOWN_14' },
    { pad: 0.6, cd:  7, tag: 'RELAX_COOLDOWN_7' },
  ];
  for (const t of tiers) {
    if (t.tag) relax.push(t.tag);
    const pool = items.filter(i => {
      const s = state.get(i.id) ?? fresh(i);
      const { lo, hi } = band(theta[i.subject] ?? 0);
      return s.b >= lo - t.pad && s.b <= hi + t.pad
          && (s.lastSeenAt === null || now - s.lastSeenAt > t.cd * 864e5)
          && groupCooled(i, state, items, now)
          && s.exposures < MAX_EXPOSURES_PER_QUARTER;
    });
    if (pool.length > 0) return { pool, relaxations: relax };
  }
  return { pool: [], relaxations: [...relax, 'EXHAUSTED'] };
}
```

---

## Bank-health monitor

Shown on Home when it bites, not buried in Stats.

```ts
export function bankHealth(pool: number, sessionSize: number) {
  const ratio = pool / sessionSize;
  if (ratio >= 3)   return { level: 'ok' as const };
  if (ratio >= 1.5) return { level: 'thin' as const,
    msg: 'Item bank getting thin. Generate the next module soon.' };
  return { level: 'low' as const,
    msg: 'Item bank low — the engine is relaxing its rules to fill sessions. Generate more.' };
}
```

### How many items you actually need

At 18 items/day with a 21-day cooldown, roughly **380 items** must be in circulation for zero repeats. The plan:

| Phase | Modules | Items | Reality |
|---|---|---|---|
| Week 1–2 | 2 | 60 | Degraded — cooldown at 7d, and that's fine |
| Week 3–4 | 4 | 120 | Still degraded |
| Week 6 | 8 | 240 | Approaching comfortable |
| Week 10 | 14 | 420 | Clean, 21d cooldown restored |
| Full build | 54 | 1,620 | Comfortable indefinitely |

**Plan for degradation in the first month rather than pretending it won't happen.** The app tells you it's degrading and why. That is the difference between a system you trust and one you quietly stop opening.

---

## Repeats that are not failures

Be clear in the UI about the difference, because they feel identical and aren't:

| Kind | Why | UI |
|---|---|---|
| **FSRS review** | Memory says you're about to forget it | Badge: "review" |
| **Decayed module** | You failed a regression check | Badge: "review" |
| **Forced repeat** | Bank exhausted, step 5 | Badge: **"seen before"** + the bank-low banner |

Only the third is a failure of the system, and it's the only one that gets an apologetic label.
