# Backend — Node API (phase 2 only)

**Do not build this in v1.** It is specified so that when you need it, the local-first schema already fits.

## When it becomes justified

| Trigger | Need |
|---|---|
| Two devices (phone in the field, laptop at home) | Sync |
| Your S7 human reviewer needs to read reps | Shared read |
| IndexedDB lost once | Server backup |
| Content pipeline moves off your laptop | Hosted item bank |

Until one of those is true, export/import JSON is enough and a backend is three weeks you could spend writing case studies.

---

## Shape

Next.js route handlers, not a separate Express service — one deploy, one repo, one auth story.

```
app/api/
  sync/push/route.ts      POST   batched upserts
  sync/pull/route.ts      GET    ?since=<ts>
  content/route.ts        GET    items.json + version
  review/[token]/route.ts GET    read-only rep view for the reviewer
```

Supabase Postgres (you already have it connected), RLS on every table.

If you'd rather have a standalone Node service — because Hermes already runs on the Hetzner box and you want it adjacent — Fastify with the same four routes is fine. The route contracts below don't change.

---

## Sync model: last-write-wins per record, append-only for attempts

| Table | Strategy | Why |
|---|---|---|
| `attempts` | Append-only, dedup on `id` | Immutable events. Never conflict |
| `reps` | LWW on `updatedAt`, **but `inference` and `checkBy` are immutable server-side** | A prediction whose terms can be edited after the fact is not a prediction |
| `itemState` / `learnerState` | LWW | Recomputable from attempts if it ever goes wrong — that's the fallback |
| `palaces` / `loads` | LWW | |
| `caseAnswers` | **Server enforces `unlocksAt`** | Client-side-only locks get routed around |

**Important property:** `itemState` and `learnerState` are derived. If sync corrupts them, replay `attempts` through `lib/engine/elo.ts` in order and rebuild. Keep that replay script — it is your disaster recovery and it costs twenty lines.

```ts
// scripts/rebuild-state.ts
const sorted = attempts.sort((a,b) => a.ts - b.ts);
let theta: Record<string, number> = {};
const items = new Map<string, {b:number;n:number}>();
for (const a of sorted) {
  const it = items.get(a.itemId) ?? { b: seedB(a.itemId), n: 0 };
  const sub = subjectOf(a.itemId);
  const t = theta[sub] ?? 0, nL = learnerN[sub] ?? 0;
  const u = update(t, nL, it.b, it.n, a.correct);
  theta[sub] = u.theta; learnerN[sub] = u.nL;
  items.set(a.itemId, { b: u.b, n: u.nI });
}
```

---

## Schema (Postgres)

```sql
create table reps (
  id            text primary key,
  user_id       uuid not null references auth.users,
  date          bigint not null,
  who           text not null,
  obs           text[] not null check (array_length(obs,1) = 3),
  inference     text not null check (char_length(inference) <= 200),
  confidence    int  not null check (confidence between 50 and 99),
  check_by      bigint not null,
  stakes        text not null check (stakes in ('low','med','high')),
  resolver_type text not null check (resolver_type in ('external','self')),
  outcome       text check (outcome in ('right','wrong','cant_tell')),
  resolved_at   bigint,
  updates       jsonb not null default '[]',
  created_at    timestamptz default now(),
  updated_at    timestamptz default now()
);

-- the rule that makes the measurement mean anything
create or replace function reps_immutable_terms() returns trigger as $$
begin
  if new.inference is distinct from old.inference
     or new.check_by is distinct from old.check_by
     or new.confidence is distinct from old.confidence then
    raise exception 'rep terms are immutable after creation';
  end if;
  return new;
end $$ language plpgsql;

create trigger reps_lock before update on reps
  for each row execute function reps_immutable_terms();
```

Confidence changes go in `updates[]` (from / to / reason / ts), never by overwriting the field. The original number is the thing being scored.

RLS, every table:
```sql
alter table reps enable row level security;
create policy own_rows on reps using (user_id = auth.uid());
```

---

## The reviewer endpoint (S7)

Your named reviewer must read 5 reps a month without an account.

```ts
// GET /api/review/[token]
// token: opaque, single-purpose, 30-day expiry, revocable, scoped to N reps
```

Returns a read-only HTML page: who, inference, stated confidence, outcome. **Never** the observations — those contain live detail about named third parties (customers, family) who did not agree to be read.

| Rule | |
|---|---|
| Token scope | A fixed set of rep ids, chosen by you, at generation time |
| Expiry | 30 days, hard |
| Revocable | One button in Settings |
| Contents | Inference + confidence + outcome only |
| Never exposed | `obs[]`, `who` beyond a first name, anything from the weekly review |

---

## Content pipeline

```
content/**.md ──┐
                ├─ scripts/build-content.ts ─→ public/items.json (+ sha256)
content/**.yaml ┘        │
                         └─ scripts/lint-content.ts  (CI: fails the build)
```

Items ship as a static file with a version hash. The client checks the hash on load and re-seeds when it changes. **No live generation.** The agent writes markdown into git, you review the diff, CI lints, the build emits. Generation that reaches you mid-session is unreviewed content, and unreviewed cases teach false models (`04-TESTING/03`).

---

## What this backend must never do

| Never | Why |
|---|---|
| Push notifications | The spec bans nagging. There is no version of this that isn't nagging |
| Analytics on your own usage | You'd start performing for the chart |
| Server-side scoring | Engine stays on-device and testable. The server stores; it does not judge |
| Expose reps publicly | They name real people in a town where everyone knows everyone |
