// Repository layer. All the rules that must not be routed around at 11pm live here:
// rep terms immutable, case answers locked for 24h, resting palaces need a logged override.
import { applyAnswer } from '../engine/answer';
import { median } from '../engine/fsrs';
import { mergeById } from '../engine/merge';
import {
  assertTermsUnchanged,
  createRep,
  logConfidenceUpdate,
  resolveRep,
  type RepDraft,
} from '../engine/rep';
import { CASE_LOCK_MS, PALACE_LADDER_DAYS, PALACE_REST_DAYS } from '../engine/schedule';
import { dayKey } from '../engine/streak';
import { DAY_MS } from '../engine/exposure';
import type {
  CaseAnswer,
  ExportBundle,
  Item,
  Outcome,
  Palace,
  PalaceLoad,
  Rep,
  Session,
  WeeklyReview,
} from '../engine/types';
import { getDB } from './db';
import { getSetting } from './settings';

export const uid = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

// ── Reps ──────────────────────────────────────────────────────────────
export const reps = {
  async create(draft: RepDraft, now = Date.now()): Promise<Rep> {
    const words = await getSetting('guardWords');
    const rep = createRep(draft, uid(), now, words);
    await getDB().reps.add(rep);
    return rep;
  },
  async save(next: Rep): Promise<void> {
    const db = getDB();
    await db.transaction('rw', db.reps, async () => {
      const prev = await db.reps.get(next.id);
      if (prev) assertTermsUnchanged(prev, next);
      await db.reps.put(next);
    });
  },
  async resolve(id: string, outcome: Outcome, now = Date.now()) {
    const prev = await getDB().reps.get(id);
    if (!prev) throw new Error('Rep not found');
    await reps.save(resolveRep(prev, outcome, now));
  },
  async logUpdate(id: string, to: number, reason: string, now = Date.now()) {
    const prev = await getDB().reps.get(id);
    if (!prev) throw new Error('Rep not found');
    await reps.save(logConfidenceUpdate(prev, to, reason, now));
  },
  all: () => getDB().reps.orderBy('date').reverse().toArray(),
};

// ── Drill ─────────────────────────────────────────────────────────────
export const drill = {
  /** Record one answer: attempt + Elo + FSRS + exposure, in one transaction. */
  async answer(item: Item, correct: boolean, responseMs: number, now = Date.now()) {
    const db = getDB();
    return db.transaction('rw', db.attempts, db.itemState, db.learnerState, async () => {
      const recent = await db.attempts.orderBy('ts').reverse().limit(50).toArray();
      const res = applyAnswer({
        id: uid(),
        item,
        itemState: await db.itemState.get(item.id),
        learnerState: await db.learnerState.get(item.subject),
        correct,
        responseMs,
        medianMs: median(recent.map((a) => a.responseMs)),
        now,
      });
      await db.attempts.add(res.attempt);
      await db.itemState.put(res.itemState);
      await db.learnerState.put(res.learnerState);
      return res;
    });
  },
};

// ── Sessions ──────────────────────────────────────────────────────────
export const sessions = {
  async today(now = Date.now()): Promise<Session | undefined> {
    const key = dayKey(now);
    const all = await getDB().sessions.toArray();
    return all.find((s) => dayKey(s.date) === key);
  },
  async upsertToday(patch: (s: Session) => Session, dayType: Session['dayType'], now = Date.now()) {
    const cur =
      (await sessions.today(now)) ??
      ({
        id: uid(),
        date: now,
        dayType,
        blocks: [],
        itemsServed: [],
        flags: [],
        overran: false,
        shutdownNote: '',
      } satisfies Session);
    const next = patch(cur);
    await getDB().sessions.put(next);
    return next;
  },
};

// ── Cases ─────────────────────────────────────────────────────────────
export const cases = {
  async submit(caseId: string, answerText: string, now = Date.now()): Promise<CaseAnswer> {
    if (!answerText.trim()) throw new Error('Write your answer before submitting');
    const a: CaseAnswer = {
      id: uid(),
      caseId,
      answerText,
      submittedAt: now,
      unlocksAt: now + CASE_LOCK_MS,
      rubricScores: null,
      totalScore: null,
      scoredAt: null,
    };
    await getDB().caseAnswers.add(a);
    return a;
  },
  async score(answerId: string, scores: number[], now = Date.now()) {
    const db = getDB();
    const a = await db.caseAnswers.get(answerId);
    if (!a) throw new Error('Answer not found');
    if (now < a.unlocksAt) throw new Error('Still locked');
    if (scores.length !== 5 || scores.some((s) => ![0, 1, 2].includes(s))) throw new Error('Five scores of 0/1/2');
    await db.caseAnswers.update(answerId, {
      rubricScores: scores,
      totalScore: scores.reduce((x, y) => x + y, 0),
      scoredAt: now,
    });
  },
  forCase: (caseId: string) => getDB().caseAnswers.where('caseId').equals(caseId).sortBy('submittedAt'),
};

// ── Palaces ───────────────────────────────────────────────────────────
export class PalaceRestingError extends Error {
  constructor(public restUntil: number) {
    super('Palace is resting');
  }
}

export const palaces = {
  async create(name: string, labels: string[], now = Date.now()): Promise<Palace> {
    const p: Palace = {
      id: uid(),
      name: name.trim(),
      loci: labels.map((l) => l.trim()).filter(Boolean).map((label, index) => ({ index, label })),
      createdAt: now,
      restUntil: null,
      overrides: [],
    };
    if (!p.name || p.loci.length === 0) throw new Error('Name the palace and at least one locus');
    await getDB().palaces.add(p);
    return p;
  },
  /** Refuses a resting palace unless an override reason is given — and logs that override. */
  async encode(
    palaceId: string,
    contentSetName: string,
    placements: PalaceLoad['placements'],
    opts: { overrideReason?: string; now?: number } = {},
  ): Promise<PalaceLoad> {
    const now = opts.now ?? Date.now();
    const db = getDB();
    return db.transaction('rw', db.palaces, db.loads, async () => {
      const p = await db.palaces.get(palaceId);
      if (!p) throw new Error('Palace not found');
      if (p.restUntil != null && p.restUntil > now) {
        if (!opts.overrideReason?.trim()) throw new PalaceRestingError(p.restUntil);
        await db.palaces.update(palaceId, {
          overrides: [...p.overrides, { ts: now, reason: opts.overrideReason.trim() }],
          restUntil: null,
        });
      }
      const load: PalaceLoad = {
        id: uid(),
        palaceId,
        contentSetName: contentSetName.trim(),
        placements: placements.filter((x) => x.content.trim()),
        encodedAt: now,
        walks: [],
      };
      if (load.placements.length === 0) throw new Error('Place content on at least one locus');
      await db.loads.add(load);
      return load;
    });
  },
  async walk(loadId: string, score: number, durationMs: number, now = Date.now()) {
    const db = getDB();
    await db.transaction('rw', db.palaces, db.loads, async () => {
      const l = await db.loads.get(loadId);
      if (!l) throw new Error('Load not found');
      const walks = [...l.walks, { ts: now, score, durationMs }];
      await db.loads.update(loadId, { walks });
      // Ladder complete → the palace rests (interference protection, S2 C1).
      if (walks.length >= PALACE_LADDER_DAYS.length)
        await db.palaces.update(l.palaceId, { restUntil: now + PALACE_REST_DAYS * DAY_MS });
    });
  },
  /** Done with this load early: the palace rests 14 days before it can take a new set. */
  async retire(palaceId: string, now = Date.now()) {
    await getDB().palaces.update(palaceId, { restUntil: now + PALACE_REST_DAYS * DAY_MS });
  },
};

// ── Weekly review ─────────────────────────────────────────────────────
export const reviews = {
  save: (r: WeeklyReview) => getDB().reviews.put(r),
  all: () => getDB().reviews.orderBy('weekOf').reverse().toArray(),
};

// ── Export / import ───────────────────────────────────────────────────
export async function exportAll(now = Date.now()): Promise<ExportBundle> {
  const db = getDB();
  const bundle: ExportBundle = {
    schemaVersion: 1,
    exportedAt: now,
    reps: await db.reps.toArray(),
    attempts: await db.attempts.toArray(),
    itemState: await db.itemState.toArray(),
    learnerState: await db.learnerState.toArray(),
    palaces: await db.palaces.toArray(),
    loads: await db.loads.toArray(),
    caseAnswers: await db.caseAnswers.toArray(),
    sessions: await db.sessions.toArray(),
    reviews: await db.reviews.toArray(),
  };
  await db.meta.put({ key: 'lastExportAt', value: now });
  return bundle;
}

export interface ImportSummary {
  [table: string]: { added: number; updated: number };
}

/** Merge, not replace. Keyed on id; newest timestamp wins. Rep terms never change via import. */
export async function importAll(raw: unknown): Promise<ImportSummary> {
  const b = raw as Partial<ExportBundle>;
  if (!b || b.schemaVersion !== 1) throw new Error('Not a MINDOS export (schemaVersion 1)');
  const db = getDB();
  const summary: ImportSummary = {};
  await db.transaction('rw', db.tables, async () => {
    const run = async <T extends { id: string }>(
      name: string,
      table: { toArray(): Promise<T[]>; bulkPut(x: T[]): Promise<unknown> },
      incoming: T[] | undefined,
      stamp: (x: T) => number,
    ) => {
      if (!incoming?.length) return;
      const existing = await table.toArray();
      const { merged, added, updated } = mergeById(existing, incoming, stamp);
      const changed = merged.filter((m) => !existing.includes(m));
      if (changed.length) await table.bulkPut(changed);
      summary[name] = { added, updated };
    };

    // Reps: an existing rep keeps its terms; only resolution/updates may come in newer.
    if (b.reps?.length) {
      const existing = new Map((await db.reps.toArray()).map((r) => [r.id, r]));
      let added = 0;
      let updated = 0;
      for (const r of b.reps) {
        const cur = existing.get(r.id);
        if (!cur) {
          await db.reps.add(r);
          added++;
        } else if ((r.updatedAt ?? 0) > (cur.updatedAt ?? 0)) {
          await db.reps.put({
            ...cur,
            outcome: r.outcome,
            resolvedAt: r.resolvedAt,
            updates: r.updates,
            updatedAt: r.updatedAt,
          });
          updated++;
        }
      }
      summary.reps = { added, updated };
    }
    await run('attempts', db.attempts, b.attempts, (x) => x.ts);
    const lastWalk = (l: PalaceLoad) => Math.max(l.encodedAt, ...l.walks.map((w) => w.ts));
    await run('palaces', db.palaces, b.palaces, (x) => Math.max(x.createdAt, ...x.overrides.map((o) => o.ts)));
    await run('loads', db.loads, b.loads, lastWalk);
    await run('caseAnswers', db.caseAnswers as never, b.caseAnswers, (x: CaseAnswer) => x.scoredAt ?? x.submittedAt);
    await run('sessions', db.sessions, b.sessions, (x) => Math.max(x.date, ...x.blocks.map((bl) => bl.endedAt)));
    await run('reviews', db.reviews, b.reviews, (x) => x.weekOf);

    // Derived state: keyed differently; newest wins on lastSeenAt / last history point.
    if (b.itemState?.length) {
      let n = 0;
      for (const s of b.itemState) {
        const cur = await db.itemState.get(s.itemId);
        if (!cur || (s.lastSeenAt ?? 0) > (cur.lastSeenAt ?? 0)) {
          await db.itemState.put(s);
          n++;
        }
      }
      summary.itemState = { added: 0, updated: n };
    }
    if (b.learnerState?.length) {
      let n = 0;
      const last = (h: { ts: number }[]) => h[h.length - 1]?.ts ?? 0;
      for (const s of b.learnerState) {
        const cur = await db.learnerState.get(s.subject);
        if (!cur || last(s.history) > last(cur.history)) {
          await db.learnerState.put(s);
          n++;
        }
      }
      summary.learnerState = { added: 0, updated: n };
    }
  });
  return summary;
}
