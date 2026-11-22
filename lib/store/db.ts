// Dexie / IndexedDB. Content tables are replaceable (re-seeded from items.json);
// state tables are not. Never store a learned value inside a content record.
import Dexie, { type Table } from 'dexie';
import type {
  Attempt,
  CaseAnswer,
  CasePrompt,
  ConceptCard,
  Item,
  ItemState,
  LearnerState,
  Palace,
  PalaceLoad,
  Rep,
  Session,
  WeeklyReview,
} from '../engine/types';
import { ImmutableTermsError } from '../engine/rep';

export interface ModuleRow {
  id: string;
  subject: string;
  module: string;
  title: string;
  objective: string;
  status: 'live' | 'draft';
}

export interface SubjectRow {
  id: string;
  title: string;
  grade: string;
  block: number;
}

export interface MetaRow {
  key: string;
  value: unknown;
}

export class MindOSDB extends Dexie {
  items!: Table<Item, string>;
  cards!: Table<ConceptCard, string>;
  cases!: Table<CasePrompt, string>;
  modules!: Table<ModuleRow, string>;
  subjects!: Table<SubjectRow, string>;
  attempts!: Table<Attempt, string>;
  itemState!: Table<ItemState, string>;
  learnerState!: Table<LearnerState, string>;
  reps!: Table<Rep, string>;
  palaces!: Table<Palace, string>;
  loads!: Table<PalaceLoad, string>;
  caseAnswers!: Table<CaseAnswer, string>;
  sessions!: Table<Session, string>;
  reviews!: Table<WeeklyReview, string>;
  meta!: Table<MetaRow, string>;

  constructor(name = 'mindos') {
    super(name);
    this.version(1).stores({
      items: 'id, subject, module, band, variantGroup',
      cards: 'id, subject, module',
      cases: 'id, subject, module, level',
      modules: 'id, subject',
      subjects: 'id',
      attempts: 'id, itemId, ts',
      itemState: 'itemId, lastSeenAt, subject',
      learnerState: 'subject',
      reps: 'id, date, checkBy, outcome, stakes',
      palaces: 'id',
      loads: 'id, palaceId, encodedAt',
      caseAnswers: 'id, caseId, submittedAt, unlocksAt',
      sessions: 'id, date',
      reviews: 'id, weekOf',
      meta: 'key',
    });

    // Second line of defence below the repo: the prediction's terms cannot be modified in place.
    const LOCKED = ['inference', 'checkBy', 'confidence', 'resolverType', 'date'];
    this.reps.hook('updating', (mods) => {
      if (Object.keys(mods).some((k) => LOCKED.includes(k))) throw new ImmutableTermsError();
    });
    // The 24h case lock lives in the data layer, not the component.
    this.caseAnswers.hook('updating', (mods, _key, obj) => {
      const touchesScore = 'rubricScores' in mods || 'totalScore' in mods || 'scoredAt' in mods;
      if (touchesScore && Date.now() < (obj as CaseAnswer).unlocksAt) throw new Error('Case answer is still locked');
      if ('answerText' in mods || 'submittedAt' in mods || 'unlocksAt' in mods)
        throw new Error('A submitted case answer cannot be edited');
    });
  }
}

let instance: MindOSDB | null = null;
export function getDB(): MindOSDB {
  if (!instance) instance = new MindOSDB();
  return instance;
}
/** Tests only. */
export function setDB(db: MindOSDB) {
  instance = db;
}
