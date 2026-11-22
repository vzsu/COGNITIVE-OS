'use client';
import { useLiveQuery } from 'dexie-react-hooks';
import { useRef, useState } from 'react';
import { Alert } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input, Label, Textarea } from '@/components/ui/input';
import { DAY_MS } from '@/lib/engine/exposure';
import { nextWalkDue } from '@/lib/engine/schedule';
import type { Palace, PalaceLoad } from '@/lib/engine/types';
import { useNow } from '@/lib/hooks/data';
import { getDB } from '@/lib/store/db';
import { PalaceRestingError, palaces as repo } from '@/lib/store/repos';
import { fmtDate, fmtDuration } from '@/lib/utils';

type Mode = { kind: 'list' } | { kind: 'new' } | { kind: 'encode'; palace: Palace } | { kind: 'walk'; palace: Palace; load: PalaceLoad };

export default function PalacePage() {
  const now = useNow();
  const [mode, setMode] = useState<Mode>({ kind: 'list' });
  const list = useLiveQuery(() => getDB().palaces.toArray(), []);
  const loads = useLiveQuery(() => getDB().loads.toArray(), []);
  if (!list || !loads) return null;

  const latest = (p: Palace) => loads.filter((l) => l.palaceId === p.id).sort((a, b) => b.encodedAt - a.encodedAt)[0];
  const back = () => setMode({ kind: 'list' });

  if (mode.kind === 'new') return <NewPalace onDone={back} />;
  if (mode.kind === 'encode') return <Encode palace={mode.palace} now={now} onDone={back} />;
  if (mode.kind === 'walk') return <Walk palace={mode.palace} load={mode.load} onDone={back} />;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold tracking-tight">Memory palace</h1>
        <Button variant="outline" onClick={() => setMode({ kind: 'new' })}>
          New palace
        </Button>
      </div>
      {list.length === 0 && (
        <p className="text-sm text-muted-foreground">
          Build one from a route you know cold — ghar se market: gate, neem tree, tea stall… Loci must be in a fixed order.
        </p>
      )}
      {list.map((p) => {
        const l = latest(p);
        const resting = p.restUntil != null && p.restUntil > now;
        const due = l ? nextWalkDue(l.encodedAt, l.walks.length) : null;
        return (
          <Card key={p.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{p.name}</CardTitle>
                <span className="flex gap-2">
                  <Badge variant="secondary">{p.loci.length} loci</Badge>
                  {resting && <Badge variant="secondary">resting · {Math.ceil((p.restUntil! - now) / DAY_MS)}d</Badge>}
                </span>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              {l && !resting && (
                <p className="text-xs text-muted-foreground">
                  {l.contentSetName} · encoded {fmtDate(l.encodedAt)} · {l.walks.length} walks
                  {l.walks.length > 0 && ` · last ${l.walks[l.walks.length - 1].score}/10`}
                  {due && ` · next walk ${due <= now ? 'due now' : fmtDate(due)}`}
                </p>
              )}
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" disabled={!l || resting} onClick={() => l && setMode({ kind: 'walk', palace: p, load: l })}>
                  Walk
                </Button>
                <Button variant="outline" onClick={() => setMode({ kind: 'encode', palace: p })}>
                  Encode
                </Button>
              </div>
              {l && !resting && (
                <Button variant="ghost" className="w-full text-xs text-muted-foreground" onClick={() => repo.retire(p.id)}>
                  Done with this set — rest the palace 14 days
                </Button>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

function NewPalace({ onDone }: { onDone: () => void }) {
  const [name, setName] = useState('');
  const [loci, setLoci] = useState('');
  const [err, setErr] = useState<string | null>(null);
  return (
    <form
      className="space-y-3"
      onSubmit={async (e) => {
        e.preventDefault();
        try {
          await repo.create(name, loci.split('\n'));
          onDone();
        } catch (x) {
          setErr((x as Error).message);
        }
      }}
    >
      <h1 className="text-lg font-semibold">New palace</h1>
      <Label htmlFor="pn">Name</Label>
      <Input id="pn" placeholder="ghar se market" value={name} onChange={(e) => setName(e.target.value)} />
      <Label htmlFor="pl">Loci, one per line, in walking order</Label>
      <Textarea id="pl" className="min-h-56" placeholder={'gate\nneem tree\ntea stall'} value={loci} onChange={(e) => setLoci(e.target.value)} />
      {err && <p className="text-sm text-amber-400">{err}</p>}
      <div className="grid grid-cols-2 gap-2">
        <Button type="button" variant="ghost" onClick={onDone}>
          Cancel
        </Button>
        <Button type="submit">Create</Button>
      </div>
    </form>
  );
}

function Encode({ palace, now, onDone }: { palace: Palace; now: number; onDone: () => void }) {
  const [setName, setSetName] = useState('');
  const [content, setContent] = useState<string[]>(() => palace.loci.map(() => ''));
  const [image, setImage] = useState<string[]>(() => palace.loci.map(() => ''));
  const [resting, setResting] = useState(palace.restUntil != null && palace.restUntil > now);
  const [override, setOverride] = useState('');
  const [err, setErr] = useState<string | null>(null);

  const save = async () => {
    try {
      await repo.encode(
        palace.id,
        setName || `set ${fmtDate(Date.now())}`,
        palace.loci.map((l, i) => ({ locusIndex: l.index, content: content[i], image: image[i] })),
        { overrideReason: override || undefined },
      );
      onDone();
    } catch (x) {
      if (x instanceof PalaceRestingError) setResting(true);
      else setErr((x as Error).message);
    }
  };

  if (resting && !override)
    return <RestingDialog palace={palace} onCancel={onDone} onOverride={(r) => setOverride(r)} />;

  return (
    <div className="space-y-3">
      <h1 className="text-lg font-semibold">Encode · {palace.name}</h1>
      <Input aria-label="Content set name" placeholder="14 farmers, 22 Nov" value={setName} onChange={(e) => setSetName(e.target.value)} />
      <ol className="space-y-3">
        {palace.loci.map((l, i) => (
          <li key={l.index} className="space-y-1">
            <p className="text-xs text-muted-foreground">
              {i + 1}. {l.label}
            </p>
            <Input
              aria-label={`Content at ${l.label}`}
              placeholder="What goes here"
              value={content[i]}
              onChange={(e) => setContent(content.map((c, k) => (k === i ? e.target.value : c)))}
            />
            <Input
              aria-label={`Image at ${l.label}`}
              placeholder="The vivid image you placed"
              value={image[i]}
              onChange={(e) => setImage(image.map((c, k) => (k === i ? e.target.value : c)))}
            />
          </li>
        ))}
      </ol>
      {err && <p className="text-sm text-amber-400">{err}</p>}
      <div className="grid grid-cols-2 gap-2">
        <Button variant="ghost" onClick={onDone}>
          Cancel
        </Button>
        <Button onClick={save}>Save load</Button>
      </div>
    </div>
  );
}

function RestingDialog({ palace, onCancel, onOverride }: { palace: Palace; onCancel: () => void; onOverride: (reason: string) => void }) {
  const [reason, setReason] = useState('');
  return (
    <div role="dialog" aria-modal="true" aria-labelledby="rest-title" className="space-y-3">
      <h1 id="rest-title" className="text-lg font-semibold">{palace.name} is resting</h1>
      <Alert>
        A freshly used palace interferes with new material — old images bleed into new ones (S2 C1). It rests until{' '}
        {fmtDate(palace.restUntil!)}.
      </Alert>
      <Label htmlFor="why">Override anyway? The reason is logged.</Label>
      <Input id="why" placeholder="Why now" value={reason} onChange={(e) => setReason(e.target.value)} />
      <div className="grid grid-cols-2 gap-2">
        <Button variant="ghost" onClick={onCancel}>
          Keep resting
        </Button>
        <Button variant="outline" disabled={!reason.trim()} onClick={() => onOverride(reason.trim())}>
          Override
        </Button>
      </div>
    </div>
  );
}

function Walk({ palace, load, onDone }: { palace: Palace; load: PalaceLoad; onDone: () => void }) {
  const started = useRef(Date.now());
  const [revealed, setRevealed] = useState<Set<number>>(new Set());
  const [score, setScore] = useState<number | null>(null);
  const placements = new Map(load.placements.map((p) => [p.locusIndex, p]));
  const stops = palace.loci.filter((l) => placements.has(l.index));
  return (
    <div className="space-y-3">
      <h1 className="text-lg font-semibold">Walk · {palace.name}</h1>
      <p className="text-xs text-muted-foreground">Recall each stop from memory before tapping. No notes.</p>
      <ol className="space-y-2">
        {stops.map((l, i) => {
          const p = placements.get(l.index)!;
          const open = revealed.has(l.index);
          return (
            <li key={l.index}>
              <button
                type="button"
                onClick={() => setRevealed(new Set(revealed).add(l.index))}
                className="flex min-h-14 w-full flex-col items-start justify-center rounded-lg border border-border px-3 py-2 text-left"
                aria-expanded={open}
              >
                <span className="text-xs text-muted-foreground">
                  {i + 1}. {l.label}
                </span>
                <span className="text-sm">{open ? `${p.content}${p.image ? ` — ${p.image}` : ''}` : 'tap to reveal'}</span>
              </button>
            </li>
          );
        })}
      </ol>
      <Label>Self-score, 0–10</Label>
      <div className="grid grid-cols-6 gap-1">
        {Array.from({ length: 11 }, (_, v) => (
          <button
            key={v}
            type="button"
            aria-pressed={score === v}
            onClick={() => setScore(v)}
            className={`min-h-11 rounded-md border border-border text-sm ${score === v ? 'bg-foreground text-background' : ''}`}
          >
            {v}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Button variant="ghost" onClick={onDone}>
          Cancel
        </Button>
        <Button
          disabled={score == null}
          onClick={async () => {
            await repo.walk(load.id, score!, Date.now() - started.current);
            onDone();
          }}
        >
          Save walk · {fmtDuration(Date.now() - started.current)}
        </Button>
      </div>
    </div>
  );
}
