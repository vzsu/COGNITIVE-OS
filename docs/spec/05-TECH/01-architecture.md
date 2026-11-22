# Architecture

---

## Constraint first

> **This is an additive build on the existing DRILLDECK engine.**
> Read the current codebase before writing anything. Match its file layout, naming, storage schema and styling. Do not refactor existing files. New screens and new storage keys only.

If DRILLDECK is the local-storage HTML app, option A below applies and the Next.js stack is a **later** migration, not a day-one decision.

---

## Two options — pick on day one, don't drift between them

| | **A. Extend DRILLDECK in place** | **B. New Next.js app** |
|---|---|---|
| Stack | Whatever DRILLDECK already is | Next.js 15 App Router, TS, Tailwind, shadcn/ui |
| Storage | localStorage, new keys only | IndexedDB via Dexie |
| Ships in | Days | 2–3 weeks |
| Risk | Engine logic in a codebase not designed for it | You build an app instead of building a habit |
| **Recommended** | **Yes — for the first 60 days** | After the habit is proven |

The failure mode on record: a well-architected study app shipped, used for nine days, abandoned. Option A removes the build from the critical path. **Do the 14 paper reps first, then option A, then consider B.**

Everything below specifies B, because that's what you asked for. All of it is portable back to A — the engine is pure functions with no framework dependency.

---

## Stack (option B)

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js 15, App Router, TypeScript strict | You know it; RSC isn't needed but doesn't hurt |
| UI | Tailwind + shadcn/ui | You already use it. Components, not a dependency |
| Charts | Recharts | shadcn's chart wrapper sits on it |
| Local DB | Dexie (IndexedDB) | localStorage caps around 5 MB and is synchronous; reps + attempts + palaces will exceed it |
| Engine | Pure TS in `/lib/engine`, zero imports from React or Dexie | Unit-testable, portable, and reusable in the DRILLDECK build |
| Tests | Vitest | The engine is the part that must be right |
| Content | MD + YAML frontmatter in `/content`, parsed at build into `items.json` | Content in git, reviewable in diffs |
| Sync (optional, later) | Supabase Postgres via route handlers | You already have it. **Not** in v1 |
| Offline | PWA, service worker, app-shell cached | You will use this in fields with no signal |

---

## Local-first, and it stays that way

```
┌─────────────────────────────────────┐
│  UI (app/)                          │
│  Home · Drill · Learn · Case        │
│  Rep · Palace · Stats · Settings    │
└───────────────┬─────────────────────┘
                │  hooks (lib/hooks)
┌───────────────▼─────────────────────┐
│  ENGINE (lib/engine) — pure TS      │
│  elo · fsrs · select · exposure     │
│  calibration · streak               │
│  no React, no Dexie, no I/O         │
└───────────────┬─────────────────────┘
                │  repository interface
┌───────────────▼─────────────────────┐
│  STORE (lib/store) — Dexie          │
│  items · attempts · itemState       │
│  learnerState · reps · palaces      │
│  cases · sessions                   │
└─────────────────────────────────────┘

   content/*.md ──build──▶ public/items.json ──seed──▶ store
```

**The hard line:** `lib/engine` never imports from `lib/store` or from React. It takes plain objects in and returns plain objects out. That is what makes it testable, and what lets you lift it straight into the DRILLDECK HTML file if you go back to option A.

---

## Directory layout

```
app/
  page.tsx                 Home — resolution queue, today, streak
  drill/page.tsx
  learn/[cardId]/page.tsx
  case/[caseId]/page.tsx
  rep/page.tsx             Daily Rep form
  palace/page.tsx
  palace/walk/[id]/page.tsx
  stats/page.tsx
  settings/page.tsx
components/
  ui/                      shadcn — unmodified
  drill/ rep/ palace/ stats/
lib/
  engine/
    elo.ts                 ability + difficulty updates
    fsrs.ts                scheduler wrapper (ts-fsrs)
    select.ts              session composition
    exposure.ts            cooldown + variant groups
    calibration.ts         Brier + decomposition + verdict
    streak.ts              never-miss-twice
    adjectiveGuard.ts      wordlist scan
    types.ts
  store/
    db.ts                  Dexie schema
    repos/
  hooks/
content/
  subjects/S1/M1/card.md items.yaml cases.yaml
scripts/
  build-content.ts         parse + lint + emit items.json
  lint-content.ts
tests/
  engine/*.test.ts
```

---

## Why no backend in v1

| Reason | Detail |
|---|---|
| No account friction | The habit dies at a login screen |
| Works in a field | Bemetara, no signal, phone in one hand |
| The data is yours | Reps about real named people — your father, your prospects. There is no good reason to put that on a server |
| Less to build | A backend is three weeks you could spend generating content |

Export/import JSON covers backup and device transfer. That is sufficient until it isn't.

**When to add Supabase:** when you want multi-device sync, or the human reviewer (S7) needs to read your reps without you emailing a JSON file. Not before. Spec in `06-backend-node-api.md`.

---

## Performance budget

| Metric | Target | Why |
|---|---|---|
| Cold start to Home | <1.5 s on a mid-range Android | Anything slower and the 35-min session starts with friction |
| Drill item render | <100 ms | It must feel like flipping cards |
| Session composition | <200 ms for a 2,000-item bank | Runs once per session; in-memory filter, no index needed at this scale |
| Bundle | <250 KB gzipped | Recharts is the heaviest import — lazy-load the Stats route |

---

## What this architecture deliberately does not have

| Not building | Why |
|---|---|
| Accounts / auth | See above |
| Notifications | The spec bans nagging. A notification is nagging |
| Social / leaderboards | Goodhart, immediately |
| AI chat inside the app | The agent generates content *offline*, into git. Live generation means unreviewed items reaching you mid-session |
| Gamification beyond the streak | Points reward volume. Volume is the enemy here |
