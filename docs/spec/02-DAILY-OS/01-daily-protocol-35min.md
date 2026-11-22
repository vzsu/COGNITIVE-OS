# The daily protocol — 35 min

Two day-types, alternating. Never more than 45 min. If it runs long, the design failed, not you.

---

## DAY A — "intake" (odd days)

| Block | Min | What | Screen |
|---|---|---|---|
| Palace walk | 3 | Walk yesterday's loci from memory. No notes. Score self /10 | `Palace → Walk` |
| Adaptive drill | 10 | 16–20 MCQs served by the engine, interleaved across subjects | `Drill` |
| Concept card | 4 | One new card. Read mechanism → source → counter → real use | `Learn` |
| Palace encode | 7 | Encode one new content set into fresh loci | `Palace → Encode` |
| Daily Rep | 5 | Who/where → 3 observations → 1 inference → confidence → check-by | `Rep` |
| Resolve + log | 3 | Clear the resolution queue. Right / Wrong / Can't tell | `Home` |
| Shutdown | 3 | One line: what surprised you today | `Home` |
| | **35** | | |

## DAY B — "application" (even days)

| Block | Min | What | Screen |
|---|---|---|---|
| Palace walk | 3 | Same as Day A | `Palace → Walk` |
| Adaptive drill | 7 | 10–12 MCQs, review-weighted (FSRS due items first) | `Drill` |
| **Case study** | 15 | One case. Write your answer **before** revealing the rubric. Rubric unlocks after you submit | `Case` |
| Daily Rep | 5 | Same as Day A | `Rep` |
| Resolve + log | 3 | | `Home` |
| Shutdown | 2 | | `Home` |
| | **35** | | |

---

## Why this split

Day A loads. Day B forces retrieval and application. Running cases every day burns you out; running drills every day teaches recognition without transfer.

The 10-min MCQ cap is deliberate. Roediger & Karpicke (*Psychological Science* 17(3):249–255, 2006) showed testing beats re-reading for retention — but their effect is on **retrieval**, not on reasoning. MCQs are the cheapest retrieval you can run. They are not the point.

---

## The Daily Rep form (the core instrument)

| Field | Input | UI rule |
|---|---|---|
| Who / where | short text | required |
| Observation 1, 2, 3 | 3 short text fields | required; adjective guard on blur |
| Inference | one text field | 200-char hard cap, single sentence |
| Confidence | slider 50–99% | **no default** — force a choice |
| Check-by | date picker | defaults +7 days, required |

### Adjective guard
On blur, scan observation fields against a local wordlist:
`nervous, confident, rude, arrogant, interested, uninterested, sad, happy, aggressive, shady, honest, dishonest, desperate, serious, casual, professional, unprofessional, keen, cold, warm, suspicious, genuine`

On match, inline nudge:
> *"That's a judgement, not an observation. What did you SEE or HEAR?"*

**Nudge only. Never block submission.** Blocking turns a 90-second habit into a chore and the habit dies.

### Resolution queue
Entries past their check-by date sit at the top of Home. One tap: **Right / Wrong / Can't tell**. Nothing else required. "Can't tell" is excluded from scoring but counted separately — a high can't-tell rate means your inferences aren't falsifiable, which is its own diagnosis.

---

## The weekly LONG REP (separate, optional, 60–90 min)

Once a week, one problem, no phone, pen and paper.

| Phase | Time | What |
|---|---|---|
| Restate | 2 min | The problem in one sentence, from memory. Polya, *How to Solve It* (1945), step 1. The drift between weeks is data |
| Hold | laddered (start at your baseline) | No new input. Tick-mark every time you catch yourself drifting |
| Dump | 3 min | 3 moves tried, 1 dead end named, 1 next lever |
| Park | — | Walk away. No grinding past the bell |

**Why park, not push:** Sio & Ormerod, *Psychological Bulletin* 135(1):94–120 (2009) — meta-analysis found an incubation effect; breaks with low cognitive demand produced the strongest benefit. The instinct to grind longer is the thing to override.

**Ladder:** week 0 = baseline (stop the clock at first device-touch). +5 min/week for 3 weeks, then a deload week at 60%. Cap at 90 min/session. Ericsson, Krampe & Tesch-Römer (*Psychological Review* 100(3):363–406, 1993) found elite performers concentrated deliberate practice in roughly hour-long blocks with limited daily totals — past that, it's sitting, not practice.

**Fail rule:** two consecutive sessions you can't hold → drop one rung. Never to zero.

---

## Streak rules

- Show **current streak** and **longest streak**.
- Missing **one** day does not reset. Missing **two consecutive** days does.
- Display the rule in the UI: **"Never miss twice."**
- No guilt copy. No red. No "you failed". No push nagging.
- After 90 unbroken days — and only then — unlock a banner suggesting a second habit. Before 90 days the app must never suggest adding anything.

---

## Hard stops

| Condition | App behaviour |
|---|---|
| Session exceeds 45 min | Soft banner: "Over 45. Stop here, it still counts." Never auto-close |
| Fewer than 10 resolved reps | Calibration screen shows `"n resolved. Need 10 before this means anything."` No score |
| `BANK_LOW` flag (eligible item pool < 1.5× session size) | Banner: "Item bank thin — generate more before the engine starts repeating" |
| Two consecutive days missed | Streak resets silently. No message about failing. Next session is normal length |
