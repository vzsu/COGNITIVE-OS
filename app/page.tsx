'use client';
import Link from 'next/link';
import { useLiveQuery } from 'dexie-react-hooks';
import { useState } from 'react';
import { Alert } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { ToggleGroup } from '@/components/ui/toggle-group';
import { calibrationReport } from '@/lib/engine/calibration';
import { bankHealth, eligible } from '@/lib/engine/exposure';
import { dueForResolution } from '@/lib/engine/rep';
import { blockWeek, dayBlocks, dayType, drillSize, isDeload, OVERRUN_MS } from '@/lib/engine/schedule';
import { dayKey } from '@/lib/engine/streak';
import type { Outcome } from '@/lib/engine/types';
import { useNow, useReps, useSettingsOrDefault, useStreak } from '@/lib/hooks/data';
import { getDB } from '@/lib/store/db';
import { reps as repRepo, sessions } from '@/lib/store/repos';

const DAY_LABEL = { A: 'Day A · intake', B: 'Day B · application', regression: 'Regression day' } as const;

export default function Home() {
  const now = useNow();
  const reps = useReps();
  const settings = useSettingsOrDefault();
  const streak = useStreak(now);
  const today = useLiveQuery(() => sessions.today(now), [dayKey(now)]);
  const pool = useLiveQuery(async () => {
    const db = getDB();
    const [items, states, learners] = await Promise.all([db.items.toArray(), db.itemState.toArray(), db.learnerState.toArray()]);
    const unlocked = new Set(settings.unlockedSubjects);
    return eligible({
      items: items.filter((i) => unlocked.has(i.subject)),
      state: new Map(states.map((s) => [s.itemId, s])),
      theta: Object.fromEntries(learners.map((l) => [l.subject, l.theta])),
      learnerN: Object.fromEntries(learners.map((l) => [l.subject, l.n])),
      now,
      cooldownDays: settings.cooldownDays,
    }).pool.length;
  }, [settings.unlockedSubjects.join(), settings.cooldownDays, dayKey(now)]);

  const type = dayType(now);
  const week = settings.blockStart ? blockWeek(settings.blockStart, now) : 1;
  const size = drillSize(week, type);
  const due = reps ? dueForResolution(reps, now) : [];
  const report = reps ? calibrationReport(reps) : null;
  const health = pool == null ? null : bankHealth(pool, size);

  const repToday = reps?.some((r) => dayKey(r.date) === dayKey(now)) ?? false;
  const done = new Set<string>([
    ...(today?.blocks.map((b) => b.name) ?? []),
    ...(repToday ? ['Daily Rep'] : []),
    ...(today?.itemsServed.length ? ['Adaptive drill', 'Regression drill'] : []),
    ...(today?.shutdownNote ? ['Shutdown'] : []),
    ...(due.length === 0 && repToday ? ['Resolve + log'] : []),
  ]);
  const blocks = dayBlocks(type);
  const doneCount = blocks.filter((b) => done.has(b.name)).length;
  const overran = today && !today.shutdownNote && now - today.date > OVERRUN_MS;
  const exportStale = settings.lastExportAt == null ? (reps?.length ?? 0) >= 10 : now - settings.lastExportAt > 30 * 864e5;

  return (
    <div className="space-y-4">
      <header className="flex items-baseline justify-between">
        <h1 className="text-lg font-semibold tracking-tight">MINDOS</h1>
        <span className="text-xs text-muted-foreground">
          {new Date(now).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' })}
        </span>
      </header>

      {due.length > 0 && <ResolutionQueue due={due} />}

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>{DAY_LABEL[type]}</CardTitle>
            <span className="text-xs text-muted-foreground">
              Block week {week}
              {isDeload(week) && ' · deload'}
            </span>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <Progress value={(100 * doneCount) / blocks.length} label="Today's blocks done" />
          <ul className="divide-y divide-border">
            {blocks.map((b) => (
              <li key={b.name}>
                <Link href={b.href} className="flex min-h-12 items-center justify-between text-sm">
                  <span className={done.has(b.name) ? 'text-muted-foreground line-through' : ''}>{b.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {b.name.includes('drill') ? `${size} items · ` : ''}
                    {b.minutes} min
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          {type === 'B' && new Date(now).getDay() === 6 && (
            <p className="text-xs text-muted-foreground">Saturday: weekly long rep — one problem, no phone, pen and paper.</p>
          )}
        </CardContent>
      </Card>

      {overran && <Alert>Over 45. Stop here, it still counts.</Alert>}
      {health && health.level !== 'ok' && <Alert>{health.msg}</Alert>}
      {report?.banners.map((b) => <Alert key={b}>{b}</Alert>)}
      {exportStale && (
        <Alert>
          No export in the last month. There is no server — <Link href="/settings" className="underline">export a backup</Link>.
        </Alert>
      )}

      <Shutdown key={today?.id ?? 'none'} initial={today?.shutdownNote ?? ''} dayType={type} />

      {streak && (
        <footer className="pt-2 text-center text-xs text-muted-foreground">
          Streak {streak.current} · longest {streak.longest}
          <br />
          Never miss twice.
        </footer>
      )}
    </div>
  );
}

function ResolutionQueue({ due }: { due: { id: string; who: string; inference: string; confidence: number }[] }) {
  return (
    <Card className="border-l-2 border-l-amber-500/60">
      <CardHeader className="pb-2">
        <CardTitle>Due to resolve · {due.length}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {due.map((r) => (
          <div key={r.id} className="space-y-2">
            <p className="text-sm leading-snug">
              <span className="text-muted-foreground">{r.who}</span> — {r.inference}
              <Badge className="ml-2">{r.confidence}%</Badge>
            </p>
            <ToggleGroup<Outcome>
              label={`Resolve: ${r.inference}`}
              value={null}
              onChange={(v) => repRepo.resolve(r.id, v)}
              options={[
                { value: 'right', label: 'Right' },
                { value: 'wrong', label: 'Wrong' },
                { value: 'cant_tell', label: "Can't tell" },
              ]}
            />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function Shutdown({ initial, dayType: dt }: { initial: string; dayType: 'A' | 'B' | 'regression' }) {
  const [note, setNote] = useState(initial);
  const [saved, setSaved] = useState(!!initial);
  return (
    <Card>
      <CardHeader>
        <CardTitle>Shutdown</CardTitle>
      </CardHeader>
      <CardContent>
        <form
          className="flex gap-2"
          onSubmit={async (e) => {
            e.preventDefault();
            await sessions.upsertToday((s) => ({ ...s, shutdownNote: note.trim() }), dt);
            setSaved(true);
          }}
        >
          <Input
            aria-label="What surprised you today?"
            placeholder="What surprised you today?"
            value={note}
            onChange={(e) => {
              setNote(e.target.value);
              setSaved(false);
            }}
          />
          <Button type="submit" variant="outline" disabled={!note.trim() || saved}>
            {saved ? 'Saved' : 'Save'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
