// Seeds content tables from /items.json when its version hash changes.
// Content tables are wiped and replaced; state tables are never touched here.
import type { CaseKey, CasePrompt, ConceptCard, Item } from '../engine/types';
import { getDB, type ModuleRow, type SubjectRow } from './db';
import { getSetting, setSetting } from './settings';

interface PublicBundle {
  version: string;
  subjects: SubjectRow[];
  modules: ModuleRow[];
  cards: ConceptCard[];
  items: Item[];
  cases: CasePrompt[];
}

let seeding: Promise<string> | null = null;

export function ensureContent(): Promise<string> {
  if (!seeding)
    seeding = (async () => {
      const res = await fetch('/items.json', { cache: 'no-cache' });
      if (!res.ok) throw new Error('items.json missing — run `npm run content`');
      const b = (await res.json()) as PublicBundle;
      if ((await getSetting('contentVersion')) === b.version) return b.version;
      const db = getDB();
      await db.transaction('rw', [db.items, db.cards, db.cases, db.modules, db.subjects, db.meta], async () => {
        await Promise.all([db.items.clear(), db.cards.clear(), db.cases.clear(), db.modules.clear(), db.subjects.clear()]);
        await db.items.bulkPut(b.items);
        await db.cards.bulkPut(b.cards);
        await db.cases.bulkPut(b.cases);
        await db.modules.bulkPut(b.modules);
        await db.subjects.bulkPut(b.subjects);
        await setSetting('contentVersion', b.version);
      });
      return b.version;
    })().catch((e) => {
      seeding = null;
      throw e;
    });
  return seeding;
}

/** Fetched only after the 24h lock opens — the write phase never loads it. */
export async function fetchCaseKey(id: string): Promise<CaseKey> {
  const res = await fetch(`/case-keys/${encodeURIComponent(id)}.json`);
  if (!res.ok) throw new Error('Case key not found');
  return res.json();
}
