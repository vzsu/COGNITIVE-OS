'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ConfidenceSlider } from '@/components/confidence-slider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ToggleGroup } from '@/components/ui/toggle-group';
import { GUARD_MESSAGE, scan } from '@/lib/engine/adjectiveGuard';
import { INFERENCE_MAX, validateDraft, type RepDraft } from '@/lib/engine/rep';
import type { ResolverType, Stakes } from '@/lib/engine/types';
import { useSettingsOrDefault } from '@/lib/hooks/data';
import { reps } from '@/lib/store/repos';
import { fromDateInput, toDateInput } from '@/lib/utils';

// One screen. No scrolling. If it scrolls, the design failed.
export default function RepPage() {
  const router = useRouter();
  const { guardWords } = useSettingsOrDefault();
  const [who, setWho] = useState('');
  const [obs, setObs] = useState<[string, string, string]>(['', '', '']);
  const [flagged, setFlagged] = useState<[string[], string[], string[]]>([[], [], []]);
  const [inference, setInference] = useState('');
  const [confidence, setConfidence] = useState<number | null>(null);
  const [checkBy, setCheckBy] = useState(() => toDateInput(Date.now() + 7 * 864e5));
  const [stakes, setStakes] = useState<Stakes | null>(null);
  const [resolver, setResolver] = useState<ResolverType | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const draft: RepDraft = {
    who,
    obs,
    inference,
    confidence,
    checkBy: checkBy ? fromDateInput(checkBy) : null,
    stakes,
    resolverType: resolver,
  };
  const errs = validateDraft(draft);
  const firstFlag = flagged.flat()[0];
  const helper = confidence == null ? 'Pick a confidence' : errs[0];

  return (
    <form
      className="-mt-1 flex flex-col gap-2"
      onSubmit={async (e) => {
        e.preventDefault();
        if (errs.length) return;
        setSaving(true);
        try {
          await reps.create(draft);
          router.push('/');
        } catch (err) {
          setError(String((err as Error).message));
          setSaving(false);
        }
      }}
    >
      <Input aria-label="Who / where" placeholder="Who / where" value={who} onChange={(e) => setWho(e.target.value)} />

      <fieldset className="space-y-1.5">
        <legend className="mb-0.5 text-xs font-medium text-muted-foreground">What did you see or hear?</legend>
        {obs.map((o, i) => (
          <Input
            key={i}
            aria-label={`Observation ${i + 1}`}
            placeholder={`${i + 1}`}
            value={o}
            className={flagged[i].length ? 'border-amber-500/60' : undefined}
            onChange={(e) => {
              const next = [...obs] as [string, string, string];
              next[i] = e.target.value;
              setObs(next);
            }}
            onBlur={() => {
              const next = [...flagged] as [string[], string[], string[]];
              next[i] = scan(obs[i], guardWords);
              setFlagged(next);
            }}
          />
        ))}
        {/* Nudge only — never blocks Save. */}
        <p aria-live="polite" className="text-xs text-amber-500 empty:hidden">
          {firstFlag ? `“${firstFlag}” — ${GUARD_MESSAGE}` : ''}
        </p>
      </fieldset>

      <div className="relative">
        <Input
          aria-label="Your inference"
          aria-describedby="inf-count"
          placeholder="Your inference — one sentence that can come out wrong"
          maxLength={INFERENCE_MAX}
          value={inference}
          onChange={(e) => setInference(e.target.value)}
          className="pr-16"
        />
        <span id="inf-count" className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[11px] tabular-nums text-muted-foreground">
          {inference.length}/{INFERENCE_MAX}
        </span>
      </div>

      <div className="flex items-center gap-3">
        <span className="shrink-0 text-xs font-medium text-muted-foreground">How confident?</span>
        <div className="flex-1">
          <ConfidenceSlider value={confidence} onChange={setConfidence} />
        </div>
      </div>

      <div className="grid grid-cols-[auto_1fr] items-end gap-2">
        <label className="flex flex-col text-xs font-medium text-muted-foreground">
          Check by
          <Input
            type="date"
            required
            value={checkBy}
            min={toDateInput(Date.now())}
            onChange={(e) => setCheckBy(e.target.value)}
            className="mt-1 w-36"
          />
        </label>
        <div className="flex flex-col text-xs font-medium text-muted-foreground">
          Stakes
          <ToggleGroup<Stakes>
            label="Stakes"
            className="mt-1"
            value={stakes}
            onChange={setStakes}
            options={[
              { value: 'low', label: 'low' },
              { value: 'med', label: 'med' },
              { value: 'high', label: 'high' },
            ]}
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span className="shrink-0 text-xs font-medium text-muted-foreground">Resolved by</span>
        <ToggleGroup<ResolverType>
          label="Resolved by"
          value={resolver}
          onChange={setResolver}
          options={[
            { value: 'external', label: 'a fact' },
            { value: 'self', label: 'me' },
          ]}
        />
      </div>

      <Button type="submit" disabled={errs.length > 0 || saving} className="w-full" aria-describedby="save-help">
        Save
      </Button>
      <p id="save-help" className="-mt-1 text-center text-xs text-muted-foreground">{error ?? (errs.length ? helper : '\u00a0')}</p>
    </form>
  );
}
