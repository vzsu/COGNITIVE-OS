'use client';
import { useLiveQuery } from 'dexie-react-hooks';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label, Textarea } from '@/components/ui/input';
import type { WeeklyReview } from '@/lib/engine/types';
import { getDB } from '@/lib/store/db';
import { reviews } from '@/lib/store/repos';
import { fmtDate } from '@/lib/utils';

const QUESTIONS: [keyof Omit<WeeklyReview, 'id' | 'weekOf'>, string][] = [
  ['wrongPredictions', 'What did I predict this week that turned out wrong?'],
  ['wouldHaveMissed', 'What did I observe that I would have missed a month ago?'],
  ['unsourcedClaim', "Where did I state a number I couldn't source?"],
  ['overranWhy', 'Which block ran over 45 min, and why?'],
  ['oneChange', 'One line: the single thing I’d change next week.'],
];

/** Monday 00:00 local of the current week. */
function weekOf(ts: number) {
  const d = new Date(ts);
  const back = (d.getDay() + 6) % 7;
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() - back).getTime();
}

export default function Review() {
  const wk = weekOf(Date.now());
  const existing = useLiveQuery(() => getDB().reviews.where('weekOf').equals(wk).first(), [wk]);
  const wrong = useLiveQuery(
    () => getDB().reps.filter((r) => r.outcome === 'wrong' && (r.resolvedAt ?? 0) >= wk).toArray(),
    [wk],
  );
  const [r, setR] = useState<WeeklyReview>({
    id: `week-${wk}`,
    weekOf: wk,
    wrongPredictions: '',
    wouldHaveMissed: '',
    unsourcedClaim: '',
    overranWhy: '',
    oneChange: '',
  });
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    if (existing) setR(existing);
  }, [existing]);

  return (
    <form
      className="space-y-3"
      onSubmit={async (e) => {
        e.preventDefault();
        await reviews.save(r);
        setSaved(true);
      }}
    >
      <h1 className="text-lg font-semibold tracking-tight">Week of {fmtDate(wk)}</h1>
      {wrong && wrong.length > 0 && (
        <ul className="rounded-lg bg-card p-3 text-xs text-muted-foreground">
          {wrong.map((x) => (
            <li key={x.id}>
              {x.who} — {x.inference} ({x.confidence}%)
            </li>
          ))}
        </ul>
      )}
      {QUESTIONS.map(([k, q]) => (
        <div key={k} className="space-y-1">
          <Label htmlFor={k}>{q}</Label>
          <Textarea
            id={k}
            className="min-h-16"
            value={r[k]}
            onChange={(e) => {
              setR({ ...r, [k]: e.target.value });
              setSaved(false);
            }}
          />
        </div>
      ))}
      <Button type="submit" className="w-full" disabled={saved}>
        {saved ? 'Saved' : 'Save review'}
      </Button>
    </form>
  );
}
