// Rep validation and the immutability rule that makes the measurement mean anything.
import { scanAll } from './adjectiveGuard';
import type { Outcome, Rep, ResolverType, Stakes } from './types';

export const INFERENCE_MAX = 200;

export interface RepDraft {
  who: string;
  obs: [string, string, string];
  inference: string;
  confidence: number | null;
  checkBy: number | null;
  stakes: Stakes | null;
  resolverType: ResolverType | null;
}

export function validateDraft(d: RepDraft): string[] {
  const errs: string[] = [];
  if (!d.who.trim()) errs.push('Who / where is required');
  if (d.obs.some((o) => !o.trim())) errs.push('Three observations are required');
  if (!d.inference.trim()) errs.push('An inference is required');
  if (d.inference.length > INFERENCE_MAX) errs.push(`Inference is over ${INFERENCE_MAX} characters`);
  if (d.confidence == null) errs.push('Pick a confidence');
  else if (!Number.isInteger(d.confidence) || d.confidence < 50 || d.confidence > 99)
    errs.push('Confidence must be a whole number from 50 to 99');
  if (d.checkBy == null) errs.push('Pick a check-by date');
  if (!d.stakes) errs.push('Pick stakes');
  if (!d.resolverType) errs.push('Pick who resolves it');
  return errs;
}

export function createRep(d: RepDraft, id: string, now: number, guardWords?: string[]): Rep {
  const errs = validateDraft(d);
  if (errs.length) throw new Error(errs.join('; '));
  return {
    id,
    date: now,
    who: d.who.trim(),
    obs: d.obs.map((o) => o.trim()) as [string, string, string],
    inference: d.inference.trim(),
    confidence: d.confidence!,
    checkBy: d.checkBy!,
    stakes: d.stakes!,
    resolverType: d.resolverType!,
    outcome: null,
    resolvedAt: null,
    updates: [],
    adjectiveFlags: scanAll(d.obs, guardWords),
    updatedAt: now,
  };
}

export class ImmutableTermsError extends Error {
  constructor() {
    super('Rep terms (inference, check-by, confidence, resolver) are immutable after creation');
  }
}

/** Fields that may change after creation. Everything else is the prediction itself. */
const LOCKED: (keyof Rep)[] = ['inference', 'checkBy', 'confidence', 'resolverType', 'date', 'id'];

export function assertTermsUnchanged(prev: Rep, next: Rep) {
  for (const k of LOCKED) if (prev[k] !== next[k]) throw new ImmutableTermsError();
}

export function resolveRep(prev: Rep, outcome: Outcome, now: number): Rep {
  return { ...prev, outcome, resolvedAt: now, updatedAt: now };
}

/** Confidence changes are logged, never overwritten. The original number is what gets scored. */
export function logConfidenceUpdate(prev: Rep, to: number, reason: string, now: number): Rep {
  if (!Number.isInteger(to) || to < 50 || to > 99) throw new Error('Confidence must be 50–99');
  const from = prev.updates.length ? prev.updates[prev.updates.length - 1].to : prev.confidence;
  return { ...prev, updates: [...prev.updates, { ts: now, from, to, reason }], updatedAt: now };
}

/** Unresolved reps whose check-by has passed — the resolution queue. */
export function dueForResolution(reps: Rep[], now: number): Rep[] {
  return reps.filter((r) => r.outcome == null && r.checkBy <= now).sort((a, b) => a.checkBy - b.checkBy);
}
