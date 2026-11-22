# Data model

Dexie/IndexedDB for option B. For option A (DRILLDECK in place), the same shapes live under **new localStorage keys** — never mixed into the existing quiz attempt history.

---

## Dexie schema

```ts
// lib/store/db.ts
import Dexie, { Table } from 'dexie';

export class MindOSDB extends Dexie {
  items!:        Table<Item, string>;
  cards!:        Table<ConceptCard, string>;
  cases!:        Table<CaseStudy, string>;
  attempts!:     Table<Attempt, string>;
  itemState!:    Table<ItemState, string>;
  learnerState!: Table<LearnerState, string>;
  reps!:         Table<Rep, string>;
  palaces!:      Table<Palace, string>;
  loads!:        Table<PalaceLoad, string>;
  caseAnswers!:  Table<CaseAnswer, string>;
  sessions!:     Table<Session, string>;
  reviews!:      Table<WeeklyReview, string>;

  constructor() {
    super('mindos');
    this.version(1).stores({
      items:        'id, subject, module, band, variantGroup',
      cards:        'id, subject, module',
      cases:        'id, subject, module, level',
      attempts:     'id, itemId, ts',
      itemState:    'itemId, lastSeenAt, dueAt, subject',
      learnerState: 'subject',
      reps:         'id, date, checkBy, outcome, stakes',
      palaces:      'id',
      loads:        'id, palaceId, lastWalkAt',
      caseAnswers:  'id, caseId, submittedAt, unlocksAt',
      sessions:     'id, date',
      reviews:      'id, weekOf',
    });
  }
}
export const db = new MindOSDB();
```

---

## Content tables (read-mostly, seeded from `items.json`)

```ts
type Band = 'recognition'|'discrimination'|'application'|'diagnosis'|'adversarial';

interface Item {
  id: string;             // "S1-M3-023"
  subject: string;        // "S1"
  module: string;         // "M3"
  conceptCard: string;    // "S1-C3"
  band: Band;
  seedB: number;          // authored difficulty, never mutated
  variantGroup?: string;  // paraphrases share a cooldown
  stem: string;
  options: { text: string; correct: boolean; misconception?: string }[];
  explanation: string;    // must contain a 4-digit year — lint-enforced
  tags: string[];
}

interface ConceptCard {
  id: string; subject: string; module: string;
  title: string;
  mechanism: string;
  source: { author: string; work: string; year: number; note?: string };
  evidenceGrade: 'A'|'B'|'C'|'D';
  realUse: string;
  counter: string;        // required — no card ships without it
}

interface CaseStudy {
  id: string; subject: string; module: string;
  level: 1|2|3|4|5;
  situation: string; dialogue: string; wrongLog: string;
  betterObservations: string[];   // length 3
  analysis: string; betterMove: string;
  emotionalRead: { feeling: string; protecting: string; cost: string };
  rubric: RubricDimension[];      // length 5
  needsReview: boolean;
}
```

---

## State tables (written constantly)

```ts
interface Attempt {
  id: string; itemId: string; ts: number;
  correct: boolean; responseMs: number;
  thetaBefore: number; bBefore: number;   // kept for replay/debugging
}

interface ItemState {
  itemId: string; subject: string;
  b: number;                 // live difficulty, starts at seedB
  n: number;                 // times answered — drives K decay
  lastSeenAt: number | null;
  exposures: number;
  fsrs: { stability: number; difficulty: number; reps: number;
          lapses: number; lastReview: number | null; dueAt: number | null } | null;
}

interface LearnerState {
  subject: string;
  theta: number;             // ability, logit scale, starts 0
  n: number;
  history: { ts: number; theta: number }[];   // for the Stats chart
}
```

**Why `b` and `theta` live in separate tables from `Item` and from each other:** content is replaceable (regenerate `items.json` any time) and state is not. Never store a learned value inside a content record.

---

## The Rep — the record that matters most

```ts
interface Rep {
  id: string;
  date: number;
  who: string;
  obs: [string, string, string];
  inference: string;              // ≤200 chars, enforced in UI
  confidence: number;             // 50–99, integer, NO default
  checkBy: number;
  stakes: 'low'|'med'|'high';
  resolverType: 'external'|'self'; // declared at creation, not at resolution
  outcome: 'right'|'wrong'|'cant_tell' | null;
  resolvedAt: number | null;
  updates: { ts: number; from: number; to: number; reason: string }[];
  adjectiveFlags: string[];       // words the guard caught; stored, never blocking
}
```

Three fields that exist to stop you fooling yourself:

| Field | Defends against |
|---|---|
| `resolverType`, set **at creation** | Deciding after the fact that your impression counts as evidence |
| `stakes` | Easy-rep farming (S3 §10) |
| `updates[]` | Silently revising the number and forgetting you did |

`inference` and `checkBy` are **immutable after creation**. Changing a prediction's terms after seeing how things are going destroys the entire measurement. Enforce in the repo layer, not just the UI.

---

## Palace

```ts
interface Palace {
  id: string; name: string;                     // "ghar se market"
  loci: { index: number; label: string }[];     // "gate", "neem tree", "tea stall"
  createdAt: number;
  restUntil: number | null;                     // overwrite protection, 14 days
}

interface PalaceLoad {
  id: string; palaceId: string;
  contentSetName: string;                        // "14 farmers, 22 Nov"
  placements: { locusIndex: number; content: string; image: string }[];
  encodedAt: number;
  walks: { ts: number; score: number; durationMs: number }[];
}
```

`restUntil` implements the interference rule from S2 C1. The UI refuses to load a palace whose `restUntil` is in the future — with an override, logged.

---

## Case answers and the 24h lock

```ts
interface CaseAnswer {
  id: string; caseId: string;
  answerText: string;
  submittedAt: number;
  unlocksAt: number;                 // submittedAt + 24h
  rubricScores: number[] | null;     // 5 dims, 0–2, scored AFTER unlock
  totalScore: number | null;
  scoredAt: number | null;
}
```

The lock is enforced in the repo, not the component. A UI-only lock is a lock you'll route around at 11pm.

---

## Sessions and review

```ts
interface Session {
  id: string; date: number;
  dayType: 'A'|'B'|'regression';
  blocks: { name: string; startedAt: number; endedAt: number }[];
  itemsServed: string[];
  overran: boolean;                  // >45 min
  shutdownNote: string;
}

interface WeeklyReview {
  id: string; weekOf: number;
  wrongPredictions: string;
  wouldHaveMissed: string;
  unsourcedClaim: string;
  overranWhy: string;
  oneChange: string;
}
```

---

## Option A: localStorage keys (DRILLDECK in place)

Namespace everything. Touch nothing existing.

| Key | Holds |
|---|---|
| `mindos.reps.v1` | `Rep[]` |
| `mindos.itemState.v1` | `Record<itemId, ItemState>` |
| `mindos.learnerState.v1` | `Record<subject, LearnerState>` |
| `mindos.attempts.v1` | `Attempt[]`, capped at the last 2,000, FIFO |
| `mindos.palaces.v1` | `Palace[]` |
| `mindos.loads.v1` | `PalaceLoad[]` |
| `mindos.caseAnswers.v1` | `CaseAnswer[]` |
| `mindos.sessions.v1` | `Session[]`, last 180 |
| `mindos.meta.v1` | `{ schemaVersion, lastExportAt }` |

**Existing DRILLDECK keys are read-only to this module.** Reps never go in the quiz attempt history. The `v1` suffix is your migration path.

Watch the 5 MB cap: `attempts` grows fastest. The FIFO cap at 2,000 is the pressure valve — and it's the reason option B exists.

---

## Export / import

One button each. Whole store as a single JSON file.

```ts
interface Export {
  schemaVersion: 1;
  exportedAt: number;
  reps: Rep[]; attempts: Attempt[]; itemState: ItemState[];
  learnerState: LearnerState[]; palaces: Palace[]; loads: PalaceLoad[];
  caseAnswers: CaseAnswer[]; sessions: Session[]; reviews: WeeklyReview[];
  // content excluded — it rebuilds from items.json
}
```

Import is **merge, not replace**, keyed on `id`, newest `ts` wins. A replace-import is how you lose six months of reps restoring a stale backup.

**Remind yourself to export monthly.** There is no server. IndexedDB is cleared by "clear site data", by some storage-pressure conditions on mobile, and by you.
