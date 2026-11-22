import { describe, expect, test } from 'vitest';
import { scan } from '@/lib/engine/adjectiveGuard';
import { mergeById } from '@/lib/engine/merge';
import { assertTermsUnchanged, createRep, dueForResolution, logConfidenceUpdate, resolveRep, validateDraft, type RepDraft } from '@/lib/engine/rep';

const draft: RepDraft = {
  who: 'Durg contractor', obs: ['asked price twice', 'he seemed nervous', 'site noise'],
  inference: 'He will not reply before Friday', confidence: 70, checkBy: 1000, stakes: 'med', resolverType: 'external',
};

describe('rep', () => {
  test('confidence has no default — null blocks save', () => {
    expect(validateDraft({ ...draft, confidence: null })).toContain('Pick a confidence');
  });
  test('inference capped at 200 chars', () => {
    expect(validateDraft({ ...draft, inference: 'x'.repeat(201) }).length).toBe(1);
  });
  test('adjective flags stored, never blocking', () => {
    const r = createRep(draft, 'r1', 0);
    expect(r.adjectiveFlags).toEqual(['nervous']);
  });
  test('terms are immutable after creation', () => {
    const r = createRep(draft, 'r1', 0);
    expect(() => assertTermsUnchanged(r, { ...r, inference: 'changed' })).toThrow();
    expect(() => assertTermsUnchanged(r, { ...r, confidence: 80 })).toThrow();
    expect(() => assertTermsUnchanged(r, resolveRep(r, 'right', 5))).not.toThrow();
  });
  test('confidence changes go to updates[], original kept', () => {
    const r = logConfidenceUpdate(createRep(draft, 'r1', 0), 60, 'new info', 5);
    expect(r.confidence).toBe(70);
    expect(r.updates).toEqual([{ ts: 5, from: 70, to: 60, reason: 'new info' }]);
  });
  test('resolution queue: past check-by and unresolved only', () => {
    const a = createRep(draft, 'a', 0);
    const b = createRep({ ...draft, checkBy: 5000 }, 'b', 0);
    expect(dueForResolution([a, b, resolveRep(a, 'wrong', 2)], 2000).map((r) => r.id)).toEqual(['a']);
  });
});

describe('adjective guard', () => {
  test('word boundaries and multi-word phrases', () => {
    expect(scan('He was warmer than usual')).toEqual([]);
    expect(scan('Bahut NERVOUS tha')).toEqual(['nervous']);
    expect(scan('no eye  contact', ['eye contact'])).toEqual(['eye contact']);
  });
});

describe('merge import', () => {
  test('merge, not replace; newest wins', () => {
    const { merged, added, updated } = mergeById(
      [{ id: '1', t: 1 }, { id: '2', t: 5 }],
      [{ id: '2', t: 3 }, { id: '3', t: 1 }, { id: '1', t: 9 }],
      (x) => x.t,
    );
    expect(added).toBe(1);
    expect(updated).toBe(1);
    expect(merged.find((x) => x.id === '2')!.t).toBe(5);
    expect(merged.find((x) => x.id === '1')!.t).toBe(9);
  });
});
