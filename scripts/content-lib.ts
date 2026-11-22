// Shared parser + lint for content/. Used by build-content.ts and lint-content.ts.
// Rules: docs/spec/04-TESTING/02-item-authoring-rules.md and 03-case-study-authoring-rules.md.
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';
import type { Band, CaseKey, CasePrompt, CaseStudy, ConceptCard, EvidenceGrade, Item } from '../lib/engine/types';
import { BANDS } from '../lib/engine/types';

export const CONTENT_DIR = path.join(process.cwd(), 'content');

export interface SubjectMeta {
  id: string;
  title: string;
  grade: string;
  block: number;
}

export interface ModuleMeta {
  id: string; // "S1-M1"
  subject: string;
  module: string;
  title: string;
  objective: string;
  status: 'live' | 'draft';
}

export interface ContentBundle {
  version: string;
  subjects: SubjectMeta[];
  modules: ModuleMeta[];
  cards: ConceptCard[];
  items: Item[];
  cases: CaseStudy[];
}

/** What ships in items.json: case prompts only. Keys go to public/case-keys/<id>.json. */
export interface PublicBundle {
  version: string;
  subjects: SubjectMeta[];
  modules: ModuleMeta[];
  cards: ConceptCard[];
  items: Item[];
  cases: CasePrompt[];
}

export function splitCase(c: CaseStudy): { prompt: CasePrompt; key: CaseKey } {
  const { betterObservations, analysis, betterMove, emotionalRead, rubric, ...prompt } = c;
  return { prompt, key: { id: c.id, betterObservations, analysis, betterMove, emotionalRead, rubric } };
}

export interface Issue {
  level: 'error' | 'warn';
  where: string;
  msg: string;
}

const MIX: Record<Band, number> = { recognition: 6, discrimination: 8, application: 8, diagnosis: 5, adversarial: 3 };
const SHORT_BANDS: Band[] = ['recognition', 'discrimination'];
const SCENARIO_WORDS = [
  'balod', 'bemetara', 'durg', 'raipur', 'parsuli', 'bhagmara', 'baghmara', 'bypass', 'village',
  'contractor', 'farmer', 'sbi life', 'courier', 'franchise', 'shopkeeper', 'shop', 'drone', 'panchayat',
  'sarpanch', 'college', 'classmate', 'father', 'family', 'dealer', 'prospect', 'agri-spray', 'spray',
];
const YEAR = /\b(1[5-9]\d\d|20\d\d)\b/;

function frontmatter(md: string): { data: Record<string, unknown>; body: string } {
  const m = md.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) throw new Error('card.md is missing YAML frontmatter');
  return { data: parse(m[1]) ?? {}, body: m[2].trim() };
}

const words = (s: string) => s.toLowerCase().match(/[a-zऀ-ॿ']+/g) ?? [];

function cosine(a: string, b: string): number {
  const va = new Map<string, number>();
  const vb = new Map<string, number>();
  for (const w of words(a)) va.set(w, (va.get(w) ?? 0) + 1);
  for (const w of words(b)) vb.set(w, (vb.get(w) ?? 0) + 1);
  let dot = 0;
  for (const [w, x] of va) dot += x * (vb.get(w) ?? 0);
  const n = (v: Map<string, number>) => Math.sqrt([...v.values()].reduce((s, x) => s + x * x, 0));
  return dot / (n(va) * n(vb) || 1);
}

const squash = (s: unknown) => String(s ?? '').replace(/\s+/g, ' ').trim();

export function loadContent(dir = CONTENT_DIR): { bundle: ContentBundle; issues: Issue[] } {
  const issues: Issue[] = [];
  const err = (where: string, msg: string) => issues.push({ level: 'error', where, msg });
  const warn = (where: string, msg: string) => issues.push({ level: 'warn', where, msg });

  const subjects = (parse(readFileSync(path.join(dir, 'subjects.yaml'), 'utf8')) ?? []) as SubjectMeta[];
  const modules: ModuleMeta[] = [];
  const cards: ConceptCard[] = [];
  const items: Item[] = [];
  const cases: CaseStudy[] = [];
  const itemModuleStatus = new Map<string, ModuleMeta>();

  const subjRoot = path.join(dir, 'subjects');
  for (const subject of readdirSync(subjRoot).sort()) {
    for (const mod_ of readdirSync(path.join(subjRoot, subject)).sort()) {
      const mdir = path.join(subjRoot, subject, mod_);
      const where = `${subject}/${mod_}`;
      const metaPath = path.join(mdir, 'module.yaml');
      if (!existsSync(metaPath)) {
        err(where, 'module.yaml missing');
        continue;
      }
      const meta = parse(readFileSync(metaPath, 'utf8')) ?? {};
      const mod: ModuleMeta = {
        id: `${subject}-${mod_}`,
        subject,
        module: mod_,
        title: squash(meta.title),
        objective: squash(meta.objective),
        status: meta.status === 'live' ? 'live' : 'draft',
      };
      modules.push(mod);

      for (const f of readdirSync(mdir).filter((f) => /^card(-\d+)?\.md$/.test(f)).sort()) {
        const { data, body } = frontmatter(readFileSync(path.join(mdir, f), 'utf8'));
        const src = (data.source ?? {}) as Record<string, unknown>;
        const card: ConceptCard = {
          id: String(data.id ?? ''),
          subject,
          module: mod_,
          title: squash(data.title),
          mechanism: squash(body),
          source: {
            author: squash(src.author),
            work: squash(src.work),
            year: Number(src.year),
            ...(src.note ? { note: squash(src.note) } : {}),
          },
          evidenceGrade: String(data.evidence_grade ?? '') as EvidenceGrade,
          realUse: squash(data.real_use),
          counter: squash(data.counter),
        };
        const cw = `${where}/${f}`;
        if (!card.id) err(cw, 'card id missing');
        if (!card.mechanism) err(cw, 'mechanism (card body) is empty');
        if (!card.source.author || !card.source.work) err(cw, 'source author and work are required');
        if (!Number.isInteger(card.source.year) || card.source.year < 100)
          err(cw, 'source year must be a year — "if you can\'t source it, cut it"');
        if (!['A', 'B', 'C', 'D'].includes(card.evidenceGrade)) err(cw, 'evidence_grade must be A/B/C/D');
        if (!card.counter) err(cw, 'counter is required — no card ships without it');
        if (!card.realUse) err(cw, 'real_use is required');
        cards.push(card);
      }

      const itemsPath = path.join(mdir, 'items.yaml');
      if (existsSync(itemsPath)) {
        const raw = (parse(readFileSync(itemsPath, 'utf8')) ?? []) as Record<string, unknown>[];
        for (const r of raw) {
          const opts = (r.options ?? []) as Record<string, unknown>[];
          const item: Item = {
            id: String(r.id ?? ''),
            subject,
            module: mod_,
            conceptCard: String(r.conceptCard ?? ''),
            band: String(r.band ?? '') as Band,
            seedB: Number(r.difficulty_b),
            ...(r.variantGroup ? { variantGroup: String(r.variantGroup) } : {}),
            stem: squash(r.stem),
            options: opts.map((o, k) => ({
              id: String(o.id ?? 'abcdefgh'[k]),
              text: squash(o.text),
              correct: o.correct === true,
              ...(o.misconception ? { misconception: squash(o.misconception) } : {}),
            })),
            explanation: squash(r.explanation),
            tags: ((r.tags ?? []) as unknown[]).map(String),
          };
          items.push(item);
          itemModuleStatus.set(item.id, mod);
        }
      }

      const casesPath = path.join(mdir, 'cases.yaml');
      if (existsSync(casesPath)) {
        const raw = (parse(readFileSync(casesPath, 'utf8')) ?? []) as Record<string, unknown>[];
        for (const r of raw) {
          const er = (r.emotional_read ?? {}) as Record<string, unknown>;
          const c: CaseStudy = {
            id: String(r.id ?? ''),
            subject,
            module: String(r.module ?? mod_),
            level: Number(r.level) as CaseStudy['level'],
            title: squash(r.title),
            situation: squash(r.situation),
            dialogue: squash(r.dialogue),
            wrongLog: squash(r.wrong_log),
            betterObservations: ((r.better_observations ?? []) as unknown[]).map(squash),
            analysis: squash(r.analysis),
            betterMove: squash(r.better_move),
            emotionalRead: { feeling: squash(er.feeling), protecting: squash(er.protecting), cost: squash(er.cost) },
            rubric: ((r.rubric ?? []) as Record<string, unknown>[]).map((d) => ({
              name: squash(d.name),
              zero: squash(d.zero),
              one: squash(d.one),
              two: squash(d.two),
            })),
            needsReview: r.needs_review !== false,
          };
          const w = `${where}/cases.yaml#${c.id}`;
          if (!c.id) err(w, 'case id missing');
          if (![1, 2, 3, 4, 5].includes(c.level)) err(w, 'level must be 1–5');
          for (const k of ['situation', 'dialogue', 'wrongLog', 'analysis', 'betterMove'] as const)
            if (!c[k]) err(w, `${k} is required`);
          if (c.betterObservations.length !== 3) err(w, 'exactly 3 better observations required');
          if (!c.emotionalRead.feeling || !c.emotionalRead.protecting || !c.emotionalRead.cost)
            err(w, 'emotional read needs feeling, protecting AND a concrete cost');
          if (c.rubric.length !== 5) err(w, 'rubric needs exactly 5 dimensions');
          if (!YEAR.test(c.analysis)) err(w, 'analysis must name its source (with a year)');
          if (c.needsReview) warn(w, 'needs_review: true — read Part 7 yourself before trusting it');
          cases.push(c);
        }
      }
    }
  }

  // ── item lint ───────────────────────────────────────────────────────
  const cardIds = new Set(cards.map((c) => c.id));
  const seen = new Set<string>();
  for (const it of items) {
    const w = it.id || '(no id)';
    if (!it.id) err(w, 'id missing');
    if (seen.has(it.id)) err(w, 'duplicate id');
    seen.add(it.id);
    if (!cardIds.has(it.conceptCard)) err(w, `conceptCard ${it.conceptCard} does not resolve (orphan item)`);
    if (!BANDS.includes(it.band)) err(w, `unknown band "${it.band}"`);
    if (!Number.isFinite(it.seedB)) err(w, 'difficulty_b must be a number');
    if (!YEAR.test(it.explanation)) err(w, 'explanation must carry a source with a 4-digit year');
    if (it.options.length !== 4) err(w, `needs 4 options, has ${it.options.length}`);
    const nCorrect = it.options.filter((o) => o.correct).length;
    if (nCorrect !== 1) err(w, `exactly one correct option required, found ${nCorrect}`);
    for (const o of it.options)
      if (!o.correct && !o.misconception) err(w, `distractor "${o.text}" has no misconception`);
    if (it.options.some((o) => /\b(all|none) of the above\b/i.test(o.text)))
      err(w, 'no "all/none of the above"');
    if (new Set(it.options.map((o) => o.id)).size !== it.options.length) err(w, 'option ids must be unique');
    if (!it.tags.includes('stated-probability')) {
      for (const [field, text] of [['stem', it.stem], ['explanation', it.explanation]] as const)
        if (/\d+%/.test(text) && !/\[illustrative\]/.test(text) && !YEAR.test(text))
          err(w, `bare percentage in ${field} without [illustrative] or a source`);
    }
    const lens = it.options.map((o) => o.text.length);
    if (Math.min(...lens) > 0 && Math.max(...lens) / Math.min(...lens) > 1.25)
      warn(w, `option length ratio ${(Math.max(...lens) / Math.min(...lens)).toFixed(2)} > 1.25`);
    const limit = SHORT_BANDS.includes(it.band) ? 40 : 120;
    const wc = it.stem.split(/\s+/).length;
    if (wc > limit) warn(w, `stem ${wc} words > ${limit} for ${it.band}`);
    if (['application', 'diagnosis', 'adversarial'].includes(it.band)) {
      const t = it.stem.toLowerCase();
      if (!SCENARIO_WORDS.some((k) => t.includes(k))) warn(w, 'scenario item has no allowed place/role keyword');
    }
  }

  // Stem similarity within a subject → variantGroup review.
  for (let i = 0; i < items.length; i++)
    for (let j = i + 1; j < items.length; j++) {
      const a = items[i];
      const b = items[j];
      if (a.subject !== b.subject) continue;
      if (a.variantGroup && a.variantGroup === b.variantGroup) continue;
      const sim = cosine(a.stem, b.stem);
      if (sim > 0.85) warn(`${a.id}~${b.id}`, `stem cosine ${sim.toFixed(2)} > 0.85 — same variantGroup?`);
    }

  // Module band mix + negative-stem cap.
  for (const mod of modules) {
    const mItems = items.filter((i) => i.subject === mod.subject && i.module === mod.module);
    if (mItems.length === 0) {
      if (mod.status === 'live') err(mod.id, 'live module has no items');
      continue;
    }
    const counts = Object.fromEntries(BANDS.map((b) => [b, mItems.filter((i) => i.band === b).length]));
    const ok = BANDS.every((b) => counts[b] === MIX[b]);
    if (!ok) {
      const msg = `band mix ${BANDS.map((b) => counts[b]).join('/')} ≠ 6/8/8/5/3`;
      if (mod.status === 'live') err(mod.id, msg);
      else warn(mod.id, `${msg} (draft)`);
    }
    // Longest-option giveaway: chance is 25%; well above that, length predicts the answer.
    const longest = mItems.filter((i) => {
      const c = i.options.find((o) => o.correct);
      return c && i.options.every((o) => o.correct || o.text.length < c.text.length);
    });
    const share = longest.length / mItems.length;
    if (mItems.length >= 8 && share > 0.35) {
      const msg = `correct option is the longest in ${longest.length}/${mItems.length} items — length gives the answer away`;
      if (mod.status === 'live') err(mod.id, msg);
      else warn(mod.id, msg);
    }
    const negs = mItems.filter((i) => /\bNOT\b/.test(i.stem));
    for (const n of negs) if (n.band !== 'discrimination') err(n.id, 'negative stem outside discrimination band');
    if (negs.length > 2) err(mod.id, `${negs.length} negative stems (max 2)`);
  }

  const payload = { subjects, modules, cards, items, cases };
  const version = createHash('sha256').update(JSON.stringify(payload)).digest('hex').slice(0, 16);
  return { bundle: { version, ...payload }, issues };
}

export function report(issues: Issue[]): number {
  const errors = issues.filter((i) => i.level === 'error');
  const warns = issues.filter((i) => i.level === 'warn');
  for (const i of warns) console.warn(`  warn  ${i.where}: ${i.msg}`);
  for (const i of errors) console.error(`  ERROR ${i.where}: ${i.msg}`);
  console.log(`lint: ${errors.length} error(s), ${warns.length} warning(s)`);
  return errors.length;
}
