'use client';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Alert } from '@/components/ui/alert';
import { Badge, GradeBadge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { composeSession, type ServedItem } from '@/lib/engine/select';
import { blockWeek, dayType, drillSize } from '@/lib/engine/schedule';
import type { ConceptCard } from '@/lib/engine/types';
import { ensureContent } from '@/lib/store/content';
import { getDB } from '@/lib/store/db';
import { drill, sessions } from '@/lib/store/repos';
import { getSettings } from '@/lib/store/settings';
import { cn } from '@/lib/utils';

type Phase = { kind: 'loading' } | { kind: 'empty' } | { kind: 'running' } | { kind: 'done'; n: number };

const FLAG_COPY: Record<string, string> = {
  BANK_LOW: 'Item bank thin — generate more before the engine starts repeating.',
  SHORT_SESSION: 'Shorter session today: the engine ran out of eligible items rather than repeat them.',
  REPEAT_SERVED: 'Some items are repeats, marked “seen before”. The bank needs more items.',
};

export default function Drill() {
  const [phase, setPhase] = useState<Phase>({ kind: 'loading' });
  const [served, setServed] = useState<ServedItem[]>([]);
  const [flags, setFlags] = useState<string[]>([]);
  const [cards, setCards] = useState<Map<string, ConceptCard>>(new Map());
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const shownAt = useRef(Date.now());
  const advanceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    (async () => {
      await ensureContent();
      const db = getDB();
      const now = Date.now();
      const [items, states, learners, cardRows, settings] = await Promise.all([
        db.items.toArray(),
        db.itemState.toArray(),
        db.learnerState.toArray(),
        db.cards.toArray(),
        getSettings(),
      ]);
      const type = dayType(now);
      const week = settings.blockStart ? blockWeek(settings.blockStart, now) : 1;
      const { served, flags } = composeSession({
        size: drillSize(week, type),
        theta: Object.fromEntries(learners.map((l) => [l.subject, l.theta])),
        learnerN: Object.fromEntries(learners.map((l) => [l.subject, l.n])),
        items,
        state: new Map(states.map((s) => [s.itemId, s])),
        now,
        unlockedSubjects: settings.unlockedSubjects,
        cooldownDays: settings.cooldownDays,
        targetP: settings.targetP,
      });
      setCards(new Map(cardRows.map((c) => [c.id, c])));
      setServed(served);
      setFlags(flags);
      if (served.length === 0) return setPhase({ kind: 'empty' });
      await sessions.upsertToday(
        (s) => ({
          ...s,
          itemsServed: [...new Set([...s.itemsServed, ...served.map((x) => x.item.id)])],
          flags: [...new Set([...s.flags, ...flags])],
        }),
        type,
        now,
      );
      shownAt.current = Date.now();
      setPhase({ kind: 'running' });
    })();
    return () => {
      if (advanceTimer.current) clearTimeout(advanceTimer.current);
    };
  }, []);

  const next = useCallback(() => {
    if (advanceTimer.current) clearTimeout(advanceTimer.current);
    advanceTimer.current = null;
    setPicked(null);
    setIdx((i) => {
      if (i + 1 >= served.length) {
        setPhase({ kind: 'done', n: served.length });
        return i;
      }
      shownAt.current = Date.now();
      return i + 1;
    });
  }, [served.length]);

  if (phase.kind === 'loading') return <p className="pt-8 text-center text-sm text-muted-foreground">Composing session…</p>;
  if (phase.kind === 'empty')
    return (
      <div className="space-y-4 pt-8">
        <p className="text-center text-sm text-muted-foreground">No items available for your unlocked subjects.</p>
        <Alert>Item bank empty — run the content build or unlock a subject in Settings.</Alert>
      </div>
    );
  if (phase.kind === 'done')
    return (
      <div className="space-y-4 pt-8 text-center">
        <p className="text-sm">Drill done · {phase.n} items.</p>
        <p className="text-xs text-muted-foreground">If that felt smooth and easy, the target has drifted too low. It should feel slightly worse than blocked study.</p>
        <Link href="/" className="inline-flex min-h-12 items-center text-sm underline">
          Back to today
        </Link>
      </div>
    );

  const cur = served[idx];
  const item = cur.item;
  const card = cards.get(item.conceptCard);
  const answered = picked != null;
  const correctId = item.options.find((o) => o.correct)!.id;
  const gotIt = picked === correctId;

  return (
    <div className="flex min-h-[calc(100dvh-7rem)] flex-col gap-4">
      <div className="flex items-center gap-2">
        <div className="flex flex-1 gap-0.5" aria-hidden>
          {served.map((_, i) => (
            <span key={i} className={cn('h-1.5 flex-1 rounded-full', i < idx || (i === idx && answered) ? 'bg-foreground/70' : 'bg-muted')} />
          ))}
        </div>
        <span className="text-xs tabular-nums text-muted-foreground" aria-label={`Item ${idx + 1} of ${served.length}`}>
          {idx + 1}/{served.length}
        </span>
      </div>

      {idx === 0 && flags.filter((f) => FLAG_COPY[f]).map((f) => <Alert key={f}>{FLAG_COPY[f]}</Alert>)}

      <div className="flex items-center justify-between">
        <Badge variant="secondary">
          {item.subject} · {item.module}
        </Badge>
        {cur.kind === 'review' && <Badge variant="review">review</Badge>}
        {cur.kind === 'repeat' && <Badge variant="seen">seen before</Badge>}
      </div>

      <p className="text-[15px] leading-relaxed">{item.stem}</p>

      <div className="space-y-2" role="group" aria-label="Options">
        {item.options.map((o, k) => {
          const isCorrect = o.id === correctId;
          const isPick = o.id === picked;
          return (
            <button
              key={o.id}
              type="button"
              disabled={answered}
              onClick={async () => {
                const ms = Date.now() - shownAt.current;
                setPicked(o.id);
                await drill.answer(item, o.id === correctId, ms);
                if (o.id === correctId) advanceTimer.current = setTimeout(next, 1200);
              }}
              className={cn(
                'flex min-h-14 w-full items-start gap-3 rounded-lg border border-border px-3 py-3 text-left text-sm transition-colors duration-150',
                !answered && 'hover:bg-muted',
                answered && isCorrect && 'border-emerald-600/50 bg-emerald-600/20 text-emerald-400',
                answered && isPick && !isCorrect && 'bg-neutral-500/20',
                answered && !isCorrect && !isPick && 'opacity-60',
              )}
            >
              <span className="w-4 shrink-0 font-medium text-muted-foreground">{'ABCD'[k]}</span>
              <span>{o.text}</span>
            </button>
          );
        })}
      </div>

      {answered && (
        <div className="space-y-2 rounded-lg bg-card p-3 text-sm" aria-live="polite">
          <p>{item.explanation}</p>
          {card && (
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <GradeBadge grade={card.evidenceGrade} />
              <Link href={`/learn?id=${card.id}`} className="underline">
                {card.title}
              </Link>
            </div>
          )}
          <Button className="mt-1 w-full" variant={gotIt ? 'ghost' : 'default'} onClick={next}>
            {idx + 1 >= served.length ? 'Finish' : 'Next'}
          </Button>
        </div>
      )}
    </div>
  );
}
