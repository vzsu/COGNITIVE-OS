# The adaptive engine — gradual difficulty

Two separate jobs that are constantly confused:

| Job | Question | Algorithm |
|---|---|---|
| **Progression** | What's the right difficulty for me *right now*? | Elo (Rasch/1PL) |
| **Retention** | When should I see this again? | FSRS |

They run independently and meet only in `select.ts`, which composes the session.

---

## Part 1 — Elo for difficulty progression

### The model
Treat each answer as a match between you (ability `θ`) and the item (difficulty `b`). One-parameter logistic:

```
P(correct) = 1 / (1 + exp(−(θ − b)))
```

After each answer, with `y ∈ {0,1}`:

```
θ ← θ + K_learner(n_learner) · (y − P)
b ← b − K_item(n_item)    · (y − P)
```

Ability and difficulty move in opposite directions off the same surprise term. A correct answer on a hard item moves `θ` a lot; a correct answer on an easy item barely moves it. That is the entire mechanism, and it is why difficulty rises automatically without a hand-tuned ladder.

**Source.** Radek Pelánek, "Applications of the Elo rating system in adaptive educational systems", *Computers & Education* 98:169–179 (2016); Pelánek, Papoušek, Řihák, Stanislav & Nižnan, "Elo-based learner modeling for the adaptive practice of facts", *User Modeling and User-Adapted Interaction* 27:89–118 (2017).

### Uncertainty-decaying K
A fixed K is wrong at both ends: too slow at the start, too jumpy forever after. Pelánek's uncertainty function:

```
K(n) = a / (1 + c · n)
```

| Param | Value | Note |
|---|---|---|
| `a_learner` | 0.60 | moves fast for the first few answers |
| `c_learner` | 0.05 | K ≈ 0.12 by n=80 |
| `a_item` | 0.40 | items calibrate slower than learners |
| `c_item` | 0.08 | |

```ts
// lib/engine/elo.ts
export const K = (a: number, c: number, n: number) => a / (1 + c * n);
export const pCorrect = (theta: number, b: number) => 1 / (1 + Math.exp(-(theta - b)));

export function update(theta: number, nL: number, b: number, nI: number, correct: boolean) {
  const p = pCorrect(theta, b);
  const y = correct ? 1 : 0;
  return {
    theta: theta + K(0.60, 0.05, nL) * (y - p),
    b:     b     - K(0.40, 0.08, nI) * (y - p),
    nL: nL + 1, nI: nI + 1, p,
  };
}
```

### Targeting the band
For a target success rate `P*`, the ideal item difficulty is:

```
b_target = θ − ln( P* / (1 − P*) )
```

At `P* = 0.85`: `ln(0.85/0.15) = 1.7346`, so `b_target = θ − 1.7346`.

Selection band `b ∈ [θ − 2.20, θ − 1.20]` gives `P ∈ [0.77, 0.90]`.

```ts
export const TARGET_P = 0.85;
export const bTarget = (theta: number) => theta - Math.log(TARGET_P / (1 - TARGET_P));
export const band = (theta: number) => ({ lo: theta - 2.20, hi: theta - 1.20 });
```

**Difficulty rises on its own.** As you answer correctly, `θ` climbs, the band slides up with it, and harder items become eligible. There is no separate "level up" logic to write, and no level the user can plateau on by grinding.

### The 85% figure — read this before trusting it
Wilson, Shenhav, Straccia & Cohen, "The Eighty Five Percent Rule for optimal learning", *Nature Communications* 10:4646 (2019), derived an optimal training error rate of **15.87%** (≈85% accuracy) for stochastic-gradient-descent learners on **binary classification** tasks, and showed it holds for simple neural networks and a perceptual-learning model.

It was **not** derived for humans answering 4-option MCQs, and Wilson explicitly declined to extend it to recommendations about school grades.

Treat `TARGET_P = 0.85` as a **tunable constant with a plausible rationale**, not a result. It is exported as a constant, logged with every session, and you can A/B it against 0.80 or 0.90 on your own data after a few hundred attempts. That is the honest version.

### Elo's own limitations
Hofman et al., "Keeping Elo alive: Evaluating and improving measurement properties of learning systems based on Elo ratings", *British Journal of Mathematical and Statistical Psychology* 79(1):95–110 (2025), show Elo ratings in educational settings are generally **not unbiased** and their variances are context-dependent. In practice: `θ` is a usable control signal for picking items, and a poor absolute measure of your ability. Plot it as a trend, never as a score.

---

## Part 2 — FSRS for retention

FSRS models memory with three quantities:

| | Meaning |
|---|---|
| **S** stability | how long memory lasts |
| **D** difficulty | how hard it is to raise stability for this item |
| **R** retrievability | probability you'd recall it right now; decays from last review |

A review is scheduled when `R` falls to the requested retention (default 0.90).

**Source.** FSRS (Free Spaced Repetition Scheduler), developed by Jarrett Ye, open source, available in Anki alongside SM-2 since Anki 23.10. Use the `ts-fsrs` package rather than reimplementing it.

```ts
// lib/engine/fsrs.ts
import { fsrs, generatorParameters, Rating, createEmptyCard } from 'ts-fsrs';
const f = fsrs(generatorParameters({ request_retention: 0.90, enable_fuzz: true }));

// MCQs are binary. Map to FSRS's 4 ratings:
//   wrong          → Again
//   right, slow    → Hard   (responseMs > 2× your rolling median)
//   right, normal  → Good
//   right, fast    → Easy   (responseMs < 0.5× median)
export function rate(correct: boolean, ms: number, medianMs: number): Rating {
  if (!correct) return Rating.Again;
  if (ms > 2.0 * medianMs) return Rating.Hard;
  if (ms < 0.5 * medianMs) return Rating.Easy;
  return Rating.Good;
}
```

**`enable_fuzz: true` matters.** Without it, everything learned on the same day comes due on the same day forever, and you get review spikes that break the 35-minute budget.

### Where FSRS does NOT apply
| Content | Scheduler | Why |
|---|---|---|
| MCQ items | FSRS | Discrete, binary-ish, high volume — what it was built for |
| Concept cards | FSRS, via their items | Same |
| **Case studies** | **Fixed ladder 7 / 21 / 60 days** | Graded 0–10 by rubric, long free-text, no clean remembered/forgot signal. Running a memory model over it would produce confident intervals from a model that doesn't fit |
| **Palace loads** | **Fixed: 1, 2, 4, 7, 14, 30 days** | Recall is a whole-route walk, not per-item. A per-item scheduler is the wrong unit |

The fixed ladders are **conventions, not results.** Stated plainly so future-you doesn't cite them as science.

---

## Part 3 — Composing a session

```ts
// lib/engine/select.ts
export function composeSession(input: {
  size: number;                  // 16–22, set by the block week
  theta: Record<string, number>;
  items: Item[];
  state: Map<string, ItemState>;
  now: number;
  unlockedSubjects: string[];
}): { served: Item[]; flags: string[] } {

  const flags: string[] = [];
  const { size, now } = input;

  // 1. REVIEWS FIRST — FSRS-due items claim up to 60% of the session
  const due = input.items
    .filter(i => input.state.get(i.id)?.fsrs?.dueAt != null
              && input.state.get(i.id)!.fsrs!.dueAt! <= now)
    .sort((a, b) => input.state.get(a.id)!.fsrs!.dueAt!
                  - input.state.get(b.id)!.fsrs!.dueAt!);
  const reviews = due.slice(0, Math.floor(size * 0.6));

  // 2. NEW ITEMS fill the rest, from the eligible pool
  const need = size - reviews.length;
  const pool = eligible(input.items, input.state, input.theta, now); // see 04-non-repetition.md
  if (pool.length < need * 1.5) flags.push('BANK_LOW');

  const picked = pickWithInterleaving(pool, need, input.theta, input.unlockedSubjects);

  // 3. ORDER: never two from the same subject back to back where avoidable
  return { served: shuffleInterleaved([...reviews, ...picked]), flags };
}
```

### Interleaving quota
```ts
const MAX_SHARE_PER_SUBJECT = 0.40;   // Rohrer & Taylor (2007)
const MIN_SUBJECTS = 3;               // once ≥3 subjects are unlocked
```

`pickWithInterleaving` walks the pool in round-robin over subjects, taking from each subject the item whose `b` is closest to that subject's own `bTarget(θ_subject)`, until `need` is filled or the quota binds.

**`θ` is per subject, not global.** You can be sharp at calibration and weak at memory palace, and a single global ability number would serve you wrong items in both.

---

## Part 4 — Cold start

A brand-new item has `b = seedB` from the authoring bands (−2.0 to +2.0) and `n = 0`. A brand-new subject has `θ = 0`.

The first ~10 answers in a subject are noisy by construction. Handling:

| Rule | Reason |
|---|---|
| First 10 items in a new subject are drawn from `band: recognition` only | You need a floor estimate before targeting means anything |
| No `θ` displayed on Stats until `n ≥ 20` for that subject | Same reason the Brier score hides below n=10 |
| `seedB` is never mutated | It's the authoring record. `b` drifts; `seedB` stays as the author's intent, and the drift between them is a useful content-quality signal — an item whose `b` has moved 1.5+ from `seedB` was mis-authored |

---

## Part 5 — Tests the engine must pass

```ts
// tests/engine/elo.test.ts
test('correct answer on a hard item raises theta more than on an easy one', ...)
test('K decays: the 100th update moves theta less than the 1st', ...)
test('bTarget(0) === -1.7346 (4dp)', ...)
test('band(theta) yields P in [0.77, 0.90]', ...)
test('b never drifts beyond [-4, 4]', ...)       // clamp

// tests/engine/select.test.ts
test('no subject exceeds 40% of a session when 3+ are unlocked', ...)
test('due reviews claim up to 60% of slots before new items', ...)
test('BANK_LOW raised when pool < 1.5x need', ...)
test('no item appears twice in one session', ...)
test('no two items sharing a variantGroup appear in one session', ...)
```

**Write these before the UI.** The engine is the only part where a silent bug costs you months of mis-targeted practice before you notice.
