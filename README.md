# MINDOS

A daily operating system for judgement, memory and command, 30–45 min a day. It runs local-first: there are no accounts and no server, and your data stays in IndexedDB on your device.

The full spec is in [`docs/spec/`](docs/spec/00-START-HERE.md). This is the spec's **Option B**: Next.js 15, TypeScript, Tailwind and Dexie.

> The spec says to do 14 days of paper reps (M0) before building, because the constraint has never been tooling. The app is here now. M0 still decides whether it gets used.

## Run

**Windows, one command** — installs Node (via winget, if you agree), dependencies, runs checks + build in parallel, starts the app and opens your browser:

```powershell
.\setup.ps1                 # everything (or double-click setup.cmd)
.\setup.ps1 -Task dev       # dev server with hot reload
.\setup.ps1 -Task check     # content, tests, typecheck, lint in parallel, then exit
.\setup.ps1 -Task build     # checks + production build, then exit
.\setup.ps1 -Task start -Port 3001
```

Per-job logs go to `.setup-logs/`. Run the script outside the repo and it clones it first.

Manually:

```bash
npm install
npm run dev          # builds content first (predev), then http://localhost:3000
npm test             # engine + store tests (Vitest)
npm run lint:content # authoring-rule lint over content/
npm run build        # content build + production build
```

## Layout

```
lib/engine/     pure TS, no React/Dexie. elo · fsrs · exposure · select · calibration
                streak · adjectiveGuard · rep · answer · schedule · merge
lib/store/      Dexie schema, repos (rules enforced here AND in DB hooks), settings, content seeding
app/            Home · Drill · Rep · Learn · Stats · Case · Palace · Review · Settings
content/        subjects.yaml + subjects/<S>/<M>/{module.yaml, card.md, items.yaml, cases.yaml}
scripts/        build-content (→ public/items.json + public/case-keys/*.json), lint-content
tests/          engine/*.test.ts, store.test.ts
```

## What's built, by milestone

| | Status |
|---|---|
| **M1 Daily Rep** | Done. One screen with no scroll, checked at 375×667 with the guard message showing. The adjective guard nudges and never blocks. The confidence slider has no default. One tap resolves from the Home queue. The streak follows never-miss-twice. Export and import (merge) work. |
| **M2 Calibration** | Done. Shows Brier with reliability, resolution and uncertainty, the band table with thin bands greyed, the stated-vs-actual chart, the computed verdict, Brier by stakes, and banners for can't-tell rate and external-resolver share. Below n=10 the screen is a single line of text. |
| **M3 Engine** | Done, and all §5 tests pass. Adds a 500-answer simulation and a replay-rebuild check. |
| **M4 Content** | Started. The pipeline and lint are done. S1·M1 has a full 30-item bank (6/8/8/5/3). S3·M2 has 8 draft items. Cards exist for S1 C1–C5 and S3 C1–C5, plus 2 S1 cases. |
| **M5 Drill + Learn** | Done. One item per screen, options shuffled per serve, correct answers stored by id, reveal in emerald or neutral (never red), review and seen-before badges, bank-health banners. |
| **M6 Cases** | Done. The rubric file is not fetched until unlock, verified in the browser. The 24h lock lives in the repo and a DB hook, followed by a 3-step unlock, scoring one dimension at a time, and the 7/21/60 ladder. |
| **M7 Palace** | Done. Builder, encode, walk with tap-to-reveal and self-score, the 14-day rest with a logged override, and the 1/2/4/7/14/30 ladder. |
| M8 More content | Next. See "Bank" below. |
| M9 Backend | Not built, on purpose. Build it only when one of the triggers in `docs/spec/05-TECH/06` fires. |

### Deviations from the spec, and why

- **The Murphy decomposition is binned on the five bands**, not on each distinct confidence value. With sparse data, per-value bins hold one rep each, so reliability ≡ Brier and resolution ≡ uncertainty: technically exact and useless. The band version leaves two small within-bin terms (Stephenson, Coelho & Jolliffe, 2008), and the code reports that gap as `residual`.
- **Case content is split** into `items.json` (prompt) and `case-keys/<id>.json` (analysis, rubric, emotional read). That is how "the rubric is not in the DOM — not fetched" holds in a static app.
- **Lint has one extra check:** a module fails if the correct option is the longest option in more than 35% of items. The first draft of S1·M1 had the correct answer longest in 26 of 38 items. It is now 0.
- **shadcn components are hand-written** in `components/ui`, using the same names and styling approach. This avoids the CLI's network fetch.

### Not yet done

- The regression day uses the normal composer with a 15-item size. It does not yet draw only from modules passed ≥30 days ago.
- A `decayed` module does not yet re-enter at 25% weight or flag its card on Learn.
- There is no weekly long-rep timer.
- `needs_review: true` is set on both cases. **Read Part 7 (the emotional read) of each one yourself** before trusting it.

## Bank

There are 38 items now, and about 380 are needed for zero repeats at 18/day with a 21-day cooldown. Until then the engine degrades in the fixed order RELAX_BAND → cooldown 14 → cooldown 7 → shorter session → labelled repeats. It tells you which step it reached. Generate ahead with the prompt in `docs/spec/04-TESTING/02`, and review every batch before committing.
