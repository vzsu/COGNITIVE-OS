// Small key-value settings in the meta table, with typed defaults.
import { JUDGEMENT_WORDS } from '../engine/adjectiveGuard';
import { DEFAULT_TARGET_P } from '../engine/elo';
import { DEFAULT_COOLDOWN_DAYS } from '../engine/exposure';
import { getDB } from './db';

export interface Settings {
  targetP: number;
  cooldownDays: number;
  guardWords: string[];
  blockStart: number | null; // start of the current 8-week block
  unlockedSubjects: string[];
  lastExportAt: number | null;
  contentVersion: string | null;
}

export const DEFAULTS: Settings = {
  targetP: DEFAULT_TARGET_P,
  cooldownDays: DEFAULT_COOLDOWN_DAYS,
  guardWords: JUDGEMENT_WORDS,
  blockStart: null,
  unlockedSubjects: ['S1', 'S3'], // block 1: S1 primary, S3 secondary
  lastExportAt: null,
  contentVersion: null,
};

export async function getSetting<K extends keyof Settings>(key: K): Promise<Settings[K]> {
  const row = await getDB().meta.get(key);
  return (row?.value as Settings[K]) ?? DEFAULTS[key];
}

export async function setSetting<K extends keyof Settings>(key: K, value: Settings[K]) {
  await getDB().meta.put({ key, value });
}

export async function getSettings(): Promise<Settings> {
  const rows = await getDB().meta.toArray();
  const out = { ...DEFAULTS } as Record<string, unknown>;
  for (const r of rows) if (r.key in DEFAULTS) out[r.key] = r.value;
  return out as unknown as Settings;
}
