# Build order

Each milestone is independently useful. If you stop at any point, what you have still works.

---

## M0 — Paper. 14 days. No code.

Five lines a day in a notebook: who, three observations, one inference, a number, a date.

**Exit:** 14 days done, ≥10 reps reaching their check-by date and resolved.

**Do not skip this.** You have shipped multiple study apps. The constraint on this system has never been tooling. If the paper habit doesn't survive two weeks, the app will not fix it — it will just be a nicer place for it to die.

---

## M1 — Daily Rep, standalone

Smallest thing that replaces the notebook.

- [ ] Rep form, one screen, no scroll
- [ ] Adjective guard (nudge only, never blocks)
- [ ] Confidence slider with **no default**
- [ ] Resolution queue on Home, one-tap resolve
- [ ] Streak with never-miss-twice
- [ ] Export / import JSON
- [ ] **No** calibration score yet

**Exit:** 20 reps logged in-app, export/import round-trips cleanly.
**Time:** ~3 days on DRILLDECK (option A), ~1 week fresh.

---

## M2 — Calibration scorer

- [ ] Brier + Murphy decomposition (reliability / resolution / uncertainty)
- [ ] Band table, 5 bands, n / actual / midpoint / gap
- [ ] Bar chart: stated vs actual
- [ ] Computed verdict line — **never hardcoded**
- [ ] n<10 gate: text only, no chart
- [ ] Thin-band greying at n<8
- [ ] Can't-tell-rate and external-resolver banners
- [ ] Brier by stakes tier

**Exit:** 10 resolved reps produce a correct, computed verdict. Unit tests on the Brier maths with hand-worked examples.

**M1 + M2 is a complete, useful product.** Everything after this is the course wrapped around it. If you stop here you still have the instrument that matters.

---

## M3 — Engine, headless

No UI. Pure TypeScript and tests only.

- [ ] `elo.ts` — update, pCorrect, bTarget, band, K decay, clamps
- [ ] `fsrs.ts` — ts-fsrs wrapper, binary→4-rating map, fuzz on
- [ ] `exposure.ts` — cooldown, variant groups, exposure cap, relaxation ladder
- [ ] `select.ts` — session composition, 60% review cap, interleaving quota
- [ ] All tests in `03-adaptive-engine.md` §5 passing

**Exit:** `pnpm test` green. Simulate 500 synthetic answers and confirm θ rises, the band tracks it, and no item repeats inside its cooldown.

**Build this before the drill UI.** A silent targeting bug costs you months of mis-aimed practice before it becomes visible.

---

## M4 — Content pipeline + first two modules

- [ ] `build-content.ts`: markdown/YAML → items.json + sha
- [ ] `lint-content.ts`: all checks from `04-TESTING/02`, fails the build
- [ ] S1 M1 and M2: 2 concept cards, 60 items, 8 cases
- [ ] Cases human-reviewed — Part 7 read on every one

**Exit:** Lint green on 60 items. You've personally read every emotional read.
**Expect this to be the slowest milestone.** Content is the real work; the app is scaffolding around it.

---

## M5 — Drill + Learn UI

- [ ] One item per screen, ≥56px options
- [ ] Shuffled options, answer stored by id
- [ ] Reveal: emerald for correct, **neutral for your wrong pick**, never red
- [ ] Explanation with source + evidence-grade badge
- [ ] Learn screen: concept card with mechanism / source / grade / real use / **counter**
- [ ] Review and "seen before" badges, visually distinct
- [ ] Bank-health banner

**Exit:** A full 18-item session in under 10 minutes with no repeats.

---

## M6 — Case studies

- [ ] Write phase — rubric not in the DOM
- [ ] 24h server-or-repo-enforced lock
- [ ] Three-step unlock: your answer → model analysis → rubric
- [ ] Per-dimension scoring, 0/1/2, one at a time
- [ ] Fixed 7/21/60 ladder

**Exit:** One case written, locked, unlocked a day later, scored.

---

## M7 — Palace

- [ ] Palace builder, loci list
- [ ] Encode mode: content + image per locus
- [ ] Walk mode: tap to reveal, self-score, duration recorded
- [ ] `restUntil` interference protection with a logged override
- [ ] Fixed 1/2/4/7/14/30 walk schedule

**Exit:** A 10-locus palace built, loaded, walked at 24h with a score.

---

## M8 — The rest of the content

S1 M3–M6, then S3, then S2… in the block order from `02-DAILY-OS/02`.

**Generate ahead, in batches, on non-drill days.** Running the generator the evening you run out is how bank quality collapses — you stop reviewing, and unreviewed cases teach false models.

---

## M9 — Backend (only if a trigger fires)

See `06-backend-node-api.md`. Triggers: second device, reviewer access, or a data loss.

---

## Timeline, honestly

| Milestone | Option A (DRILLDECK) | Option B (fresh Next.js) |
|---|---|---|
| M0 | 14 days, no code | same |
| M1 | 3 days | 1 week |
| M2 | 2 days | 3 days |
| M3 | 3 days | 3 days |
| M4 | **ongoing, slowest** | same |
| M5 | 3 days | 5 days |
| M6 | 2 days | 3 days |
| M7 | 3 days | 4 days |

These are **[illustrative]** estimates based on nothing but the scope above. Your own past builds are the better reference — check how long DRILLDECK actually took and scale from that, not from this table.

---

## The one thing that decides whether this works

Not the engine. Not the Elo maths. Not the UI.

**Whether you do the daily rep on a day when you don't feel like it.**

M0 exists to find that out in 14 days instead of 14 weeks. If M0 fails, the correct response is to make the rep smaller — two observations, no stakes tag, no check-by beyond "next week" — not to build a better app around a habit that isn't there.
