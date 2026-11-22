// content/**.md + **.yaml → public/items.json (+ version hash) and public/case-keys/<id>.json.
// Case keys are separate files so the write phase never fetches the rubric. Fails on lint errors.
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { loadContent, report, splitCase, type PublicBundle } from './content-lib';

const { bundle, issues } = loadContent();
const quiet = process.argv.includes('--quiet');
const errors = issues.filter((i) => i.level === 'error');
if (quiet) {
  if (errors.length) report(errors);
} else report(issues);
if (errors.length > 0) {
  console.error('build-content: lint errors — not writing items.json');
  process.exit(1);
}
const pub = path.join(process.cwd(), 'public');
const keysDir = path.join(pub, 'case-keys');
rmSync(keysDir, { recursive: true, force: true });
mkdirSync(keysDir, { recursive: true });
const split = bundle.cases.map(splitCase);
for (const { key } of split) writeFileSync(path.join(keysDir, `${key.id}.json`), JSON.stringify(key));
const out: PublicBundle = { ...bundle, cases: split.map((s) => s.prompt) };
writeFileSync(path.join(pub, 'items.json'), JSON.stringify(out));
console.log(
  `build-content: ${bundle.items.length} items, ${bundle.cards.length} cards, ${bundle.cases.length} cases → public/items.json (v ${bundle.version})`,
);
