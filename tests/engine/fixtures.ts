import type { Band, Item } from '@/lib/engine/types';

let seq = 0;
export function mkItem(p: Partial<Item> & { subject?: string; seedB?: number; band?: Band } = {}): Item {
  seq++;
  const subject = p.subject ?? 'S1';
  return {
    id: p.id ?? `${subject}-M1-${String(seq).padStart(4, '0')}`,
    subject,
    module: p.module ?? 'M1',
    conceptCard: p.conceptCard ?? `${subject}-C1`,
    band: p.band ?? 'application',
    seedB: p.seedB ?? 0,
    variantGroup: p.variantGroup,
    stem: p.stem ?? `stem ${seq}`,
    options: p.options ?? [
      { id: 'a', text: 'a', correct: true },
      { id: 'b', text: 'b', correct: false, misconception: 'x' },
      { id: 'c', text: 'c', correct: false, misconception: 'y' },
      { id: 'd', text: 'd', correct: false, misconception: 'z' },
    ],
    explanation: p.explanation ?? 'Source, 1999.',
    tags: p.tags ?? [],
  };
}

/** Deterministic PRNG (mulberry32) so session tests are reproducible. */
export function rng(seed = 1) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const warm = (subjects: string[]) => Object.fromEntries(subjects.map((s) => [s, 50]));
