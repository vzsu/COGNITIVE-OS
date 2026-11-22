import 'fake-indexeddb/auto';
import { beforeEach, describe, expect, test } from 'vitest';
import { MindOSDB, setDB } from '@/lib/store/db';
import { cases, exportAll, importAll, palaces, PalaceRestingError, reps } from '@/lib/store/repos';
import type { RepDraft } from '@/lib/engine/rep';

const draft: RepDraft = {
  who: 'Balod shopkeeper', obs: ['a', 'b', 'c'], inference: 'He will restock by Friday', confidence: 72,
  checkBy: Date.now() - 1000, stakes: 'low', resolverType: 'external',
};

let n = 0;
beforeEach(() => setDB(new MindOSDB(`test-${n++}`)));

describe('repo rules', () => {
  test('rep terms cannot be edited, even bypassing the repo', async () => {
    const r = await reps.create(draft);
    await expect(reps.save({ ...r, inference: 'edited' })).rejects.toThrow(/immutable/);
    const { getDB } = await import('@/lib/store/db');
    await expect(getDB().reps.update(r.id, { confidence: 90 })).rejects.toThrow(/immutable/);
    await reps.resolve(r.id, 'right');
    expect((await getDB().reps.get(r.id))!.outcome).toBe('right');
  });

  test('case answer cannot be scored before 24h, and cannot be edited', async () => {
    const now = Date.now();
    const a = await cases.submit('S1-CASE-A', 'my answer', now);
    await expect(cases.score(a.id, [2, 2, 1, 1, 0], now + 1000)).rejects.toThrow(/locked/i);
    const { getDB } = await import('@/lib/store/db');
    await expect(getDB().caseAnswers.update(a.id, { answerText: 'rewritten' })).rejects.toThrow();
    await expect(getDB().caseAnswers.update(a.id, { totalScore: 10 })).rejects.toThrow(/locked/i);
  });

  test('resting palace refuses a load without a logged override', async () => {
    const p = await palaces.create('ghar se market', ['gate', 'neem tree', 'tea stall']);
    await palaces.retire(p.id);
    await expect(palaces.encode(p.id, 'set', [{ locusIndex: 0, content: 'x', image: '' }])).rejects.toBeInstanceOf(PalaceRestingError);
    await palaces.encode(p.id, 'set', [{ locusIndex: 0, content: 'x', image: '' }], { overrideReason: 'exam tomorrow' });
    const { getDB } = await import('@/lib/store/db');
    expect((await getDB().palaces.get(p.id))!.overrides[0].reason).toBe('exam tomorrow');
  });

  test('export → import into a fresh store round-trips; re-import is a no-op merge', async () => {
    await reps.create(draft);
    const r2 = await reps.create({ ...draft, who: 'Durg dealer' });
    await reps.resolve(r2.id, 'wrong');
    const dump = JSON.parse(JSON.stringify(await exportAll()));
    setDB(new MindOSDB(`test-${n++}`));
    const s1 = await importAll(dump);
    expect(s1.reps).toEqual({ added: 2, updated: 0 });
    const s2 = await importAll(dump);
    expect(s2.reps).toEqual({ added: 0, updated: 0 });
    const all = await reps.all();
    expect(all.find((r) => r.id === r2.id)!.outcome).toBe('wrong');
  });
});
