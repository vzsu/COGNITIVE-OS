// Nudge, never block. Catches judgement words logged as observations.
// Heuer, Psychology of Intelligence Analysis (CIA CSI, 1999), Ch. 2.

export const JUDGEMENT_WORDS = [
  'nervous', 'confident', 'rude', 'arrogant', 'interested', 'uninterested', 'sad', 'happy',
  'aggressive', 'shady', 'honest', 'dishonest', 'desperate', 'serious', 'casual', 'professional',
  'unprofessional', 'keen', 'cold', 'warm', 'suspicious', 'genuine', 'fake', 'lying', 'bored',
  'excited', 'angry', 'upset', 'friendly', 'hostile', 'defensive', 'evasive',
];

/** Added once S5 unlocks: tell-words that smuggle folk body-language claims into "observations". */
export const S5_TELL_WORDS = [
  'fidget', 'gaze', 'eye contact', 'body language', 'micro expression', 'touched his nose',
];

export const GUARD_MESSAGE = "That's a judgement, not an observation. What did you SEE or HEAR?";

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export function scan(text: string, words: string[] = JUDGEMENT_WORDS): string[] {
  const t = text.toLowerCase();
  return words.filter((w) => {
    const pattern = escape(w.toLowerCase().trim()).replace(/\s+/g, '\\s+');
    return pattern.length > 0 && new RegExp(`\\b${pattern}\\b`).test(t);
  });
}

export function scanAll(texts: string[], words?: string[]): string[] {
  return [...new Set(texts.flatMap((t) => scan(t, words)))];
}
