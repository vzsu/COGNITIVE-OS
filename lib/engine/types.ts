// Plain data shapes shared by the engine, the store and the UI.
// The engine never imports from React or from the store — only from here.

export type Band = 'recognition' | 'discrimination' | 'application' | 'diagnosis' | 'adversarial';
export const BANDS: Band[] = ['recognition', 'discrimination', 'application', 'diagnosis', 'adversarial'];

export type EvidenceGrade = 'A' | 'B' | 'C' | 'D';

export interface ItemOption {
  id: string; // stable id — the correct answer is stored by id, never by index
  text: string;
  correct: boolean;
  misconception?: string;
}

export interface Item {
  id: string; // "S1-M1-023"
  subject: string; // "S1"
  module: string; // "M1"
  conceptCard: string; // "S1-C1"
  band: Band;
  seedB: number; // authored difficulty, never mutated
  variantGroup?: string; // paraphrases share a cooldown
  stem: string;
  options: ItemOption[];
  explanation: string;
  tags: string[];
}

export interface ConceptCard {
  id: string;
  subject: string;
  module: string;
  title: string;
  mechanism: string;
  source: { author: string; work: string; year: number; note?: string };
  evidenceGrade: EvidenceGrade;
  realUse: string;
  counter: string;
}

export interface RubricDimension {
  name: string;
  zero: string;
  one: string;
  two: string;
}

/** What the write phase may see. The key (analysis, rubric, emotional read) is a separate file. */
export type CasePrompt = Pick<CaseStudy, 'id' | 'subject' | 'module' | 'level' | 'title' | 'situation' | 'dialogue' | 'wrongLog' | 'needsReview'>;
export type CaseKey = Pick<CaseStudy, 'id' | 'betterObservations' | 'analysis' | 'betterMove' | 'emotionalRead' | 'rubric'>;

export interface CaseStudy {
  id: string;
  subject: string;
  module: string;
  level: 1 | 2 | 3 | 4 | 5;
  title: string;
  situation: string;
  dialogue: string;
  wrongLog: string;
  betterObservations: string[];
  analysis: string;
  betterMove: string;
  emotionalRead: { feeling: string; protecting: string; cost: string };
  rubric: RubricDimension[];
  needsReview: boolean;
}

export interface Attempt {
  id: string;
  itemId: string;
  ts: number;
  correct: boolean;
  responseMs: number;
  thetaBefore: number;
  bBefore: number;
}

export interface FsrsState {
  dueAt: number;
  stability: number;
  difficulty: number;
  elapsedDays: number;
  scheduledDays: number;
  learningSteps: number;
  reps: number;
  lapses: number;
  state: number; // ts-fsrs State enum
  lastReview: number | null;
}

export interface ItemState {
  itemId: string;
  subject: string;
  b: number; // live difficulty, starts at seedB
  n: number; // times answered — drives K decay
  lastSeenAt: number | null;
  exposures: number; // lifetime
  recentCorrect: number[]; // timestamps of correct answers, trimmed to 90 days
  fsrs: FsrsState | null;
}

export interface LearnerState {
  subject: string;
  theta: number;
  n: number;
  history: { ts: number; theta: number }[];
}

export type Stakes = 'low' | 'med' | 'high';
export type Outcome = 'right' | 'wrong' | 'cant_tell';
export type ResolverType = 'external' | 'self';

export interface Rep {
  id: string;
  date: number;
  who: string;
  obs: [string, string, string];
  inference: string;
  confidence: number; // 50–99, integer, no default
  checkBy: number;
  stakes: Stakes;
  resolverType: ResolverType;
  outcome: Outcome | null;
  resolvedAt: number | null;
  updates: { ts: number; from: number; to: number; reason: string }[];
  adjectiveFlags: string[];
  updatedAt: number;
}

export interface Palace {
  id: string;
  name: string;
  loci: { index: number; label: string }[];
  createdAt: number;
  restUntil: number | null;
  overrides: { ts: number; reason: string }[];
}

export interface PalaceLoad {
  id: string;
  palaceId: string;
  contentSetName: string;
  placements: { locusIndex: number; content: string; image: string }[];
  encodedAt: number;
  walks: { ts: number; score: number; durationMs: number }[];
}

export interface CaseAnswer {
  id: string;
  caseId: string;
  answerText: string;
  submittedAt: number;
  unlocksAt: number;
  rubricScores: number[] | null;
  totalScore: number | null;
  scoredAt: number | null;
}

export type DayType = 'A' | 'B' | 'regression';

export interface Session {
  id: string;
  date: number;
  dayType: DayType;
  blocks: { name: string; startedAt: number; endedAt: number }[];
  itemsServed: string[];
  flags: string[];
  overran: boolean;
  shutdownNote: string;
}

export interface WeeklyReview {
  id: string;
  weekOf: number;
  wrongPredictions: string;
  wouldHaveMissed: string;
  unsourcedClaim: string;
  overranWhy: string;
  oneChange: string;
}

export interface ExportBundle {
  schemaVersion: 1;
  exportedAt: number;
  reps: Rep[];
  attempts: Attempt[];
  itemState: ItemState[];
  learnerState: LearnerState[];
  palaces: Palace[];
  loads: PalaceLoad[];
  caseAnswers: CaseAnswer[];
  sessions: Session[];
  reviews: WeeklyReview[];
}
