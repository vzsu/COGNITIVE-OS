// Builds data/bank.json from content/*.js and checks the content.
// Run: node vidya-abhyas/build.mjs
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const ORDER = ["charak", "nadi", "jyotish", "atharva", "samudrik", "naam", "vastu"];
const errors = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);

const parts = (s) => (typeof s === "string" ? s.split("|") : []);
function checkText(where, s, min) {
  if (typeof s !== "string" || !s.trim()) return err(where, "missing text");
  const p = parts(s);
  if (p.length < min) err(where, `needs ${min} language parts, has ${p.length}`);
  if (p.length > 3) err(where, `too many '|' parts (${p.length})`);
  p.forEach((x, i) => { if (!x.trim()) err(where, `empty part ${i}`); });
}
function checkMcq(where, it, qParts) {
  checkText(`${where}.q`, it.q, qParts);
  if (!Array.isArray(it.o) || it.o.length < 2) return err(where, "needs at least 2 options");
  it.o.forEach((o, i) => checkText(`${where}.o${i}`, o, 2));
  const firsts = it.o.map((o) => parts(o)[0].trim().toLowerCase());
  if (new Set(firsts).size !== firsts.length) err(where, "duplicate options");
  checkText(`${where}.w`, it.w, 2);
}

const subjects = [];
let nItems = 0, nCases = 0;
for (const id of ORDER) {
  const mod = (await import(join(here, "content", `${id}.js`))).default;
  if (mod.id !== id) err(id, `id mismatch (${mod.id})`);
  checkText(`${id}.name`, mod.name, 2);
  const secIds = new Set();
  const sections = mod.sections.map((sec) => {
    if (secIds.has(sec.id)) err(`${id}.${sec.id}`, "duplicate section id");
    secIds.add(sec.id);
    checkText(`${id}.${sec.id}.name`, sec.name, 2);
    const items = sec.items.map((it, i) => {
      const qid = `${id}.${sec.id}.${i + 1}`;
      checkMcq(qid, it, 3);
      nItems++;
      const out = { id: qid, q: it.q, o: it.o, w: it.w };
      if (it.sl) out.sl = it.sl;
      if (it.src) out.src = it.src;
      return out;
    });
    return { id: sec.id, name: sec.name, items };
  });
  const caseIds = new Set();
  const cases = (mod.cases || []).map((c) => {
    const cid = `${id}.${c.id}`;
    if (caseIds.has(c.id)) err(cid, "duplicate case id");
    caseIds.add(c.id);
    checkText(`${cid}.title`, c.title, 2);
    checkText(`${cid}.intro`, c.intro, 2);
    ["guru", "bolein", "savdhan"].forEach((k) => checkText(`${cid}.${k}`, c[k], 2));
    c.steps.forEach((s, i) => checkMcq(`${cid}.step${i + 1}`, s, 2));
    if (c.chart) {
      const ps = Object.entries(c.chart.p);
      if (ps.length !== 9) err(cid, "chart needs 9 grahas");
      const ra = c.chart.p.Ra, ke = c.chart.p.Ke;
      if (((ra + 5) % 12) + 1 !== ke) err(cid, "Rahu-Ketu must be 7 houses apart");
    }
    nCases++;
    return { ...c, id: cid };
  });
  subjects.push({ id, name: mod.name, tag: mod.tag, sections, cases });
}

const roadmap = (await import(join(here, "content", "roadmap.js"))).default;
for (const id of ORDER) if (!roadmap.subjects[id]) err("roadmap", `missing ${id}`);

if (errors.length) {
  console.error(errors.join("\n"));
  console.error(`\n${errors.length} problem(s). Nothing written.`);
  process.exit(1);
}

const out = join(here, "data", "bank.json");
mkdirSync(dirname(out), { recursive: true });
const bank = { v: 1, built: new Date().toISOString().slice(0, 10), subjects, roadmap };
writeFileSync(out, JSON.stringify(bank));
console.log(`OK: ${subjects.length} subjects, ${nItems} MCQs, ${nCases} cases -> data/bank.json (${(JSON.stringify(bank).length / 1024).toFixed(0)} KB)`);
