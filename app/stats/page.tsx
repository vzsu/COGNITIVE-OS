'use client';
import dynamic from 'next/dynamic';
import { useLiveQuery } from 'dexie-react-hooks';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert } from '@/components/ui/alert';
import { calibrationReport, MIN_RESOLVED } from '@/lib/engine/calibration';
import { moduleStatus } from '@/lib/engine/schedule';
import { useNow, useReps, useStreak } from '@/lib/hooks/data';
import { getDB } from '@/lib/store/db';
import { cn } from '@/lib/utils';

const CalibrationChart = dynamic(() => import('@/components/stats/charts').then((m) => m.CalibrationChart), { ssr: false });
const ThetaChart = dynamic(() => import('@/components/stats/charts').then((m) => m.ThetaChart), { ssr: false });

const f3 = (x: number | null | undefined) => (x == null ? '—' : x.toFixed(3));

export default function Stats() {
  const now = useNow(60_000);
  const reps = useReps();
  const streak = useStreak(now);
  const learners = useLiveQuery(() => getDB().learnerState.toArray(), []);
  const modules = useLiveQuery(async () => {
    const db = getDB();
    const [items, attempts, mods] = await Promise.all([db.items.toArray(), db.attempts.orderBy('ts').toArray(), db.modules.toArray()]);
    const moduleOf = new Map(items.map((i) => [i.id, `${i.subject}-${i.module}`]));
    return mods
      .map((m) => {
        const a = attempts.filter((x) => moduleOf.get(x.itemId) === m.id);
        return { ...m, ...moduleStatus(a, false) };
      })
      .filter((m) => m.n > 0);
  }, []);

  if (!reps) return null;
  const r = calibrationReport(reps);

  // Below n=10 the whole screen is one line.
  if (r.gated)
    return (
      <p className="pt-8 text-center text-sm text-muted-foreground">
        {r.resolvedCount} resolved. Need {MIN_RESOLVED} before this means anything.
      </p>
    );

  const d = r.decomposition!;
  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold tracking-tight">Calibration</h1>

      {/* 1. Brier, never alone */}
      <Card>
        <CardContent className="grid grid-cols-4 gap-2 pt-4 text-center">
          <Stat label="Brier" value={f3(d.brier)} hint="lower is better" strong />
          <Stat label="Reliability" value={f3(d.reliability)} hint="lower" />
          <Stat label="Resolution" value={f3(d.resolution)} hint="higher" />
          <Stat label="Uncertainty" value={f3(d.uncertainty)} hint="base rate" />
        </CardContent>
      </Card>

      {/* 2–3. Bands, chart, computed verdict */}
      <Card>
        <CardHeader>
          <CardTitle>Stated vs actual</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <CalibrationChart bands={r.bands} />
          <table className="w-full text-sm tabular-nums">
            <caption className="sr-only">Calibration by confidence band</caption>
            <thead className="text-xs text-muted-foreground">
              <tr>
                <th className="py-1 text-left font-normal">Band</th>
                <th className="text-right font-normal">n</th>
                <th className="text-right font-normal">actual</th>
                <th className="text-right font-normal">mid</th>
                <th className="text-right font-normal">gap</th>
              </tr>
            </thead>
            <tbody>
              {r.bands.map((b) => (
                <tr key={b.lo} className={cn('border-t border-border', b.thin && 'text-muted-foreground/60')}>
                  <td className="py-1.5">
                    {b.lo}–{b.hi}
                    {b.thin && b.n > 0 && <span className="ml-1 text-[10px]">thin</span>}
                  </td>
                  <td className="text-right">{b.n}</td>
                  <td className="text-right">{b.actual == null ? '—' : `${Math.round(b.actual)}%`}</td>
                  <td className="text-right">{b.mid}</td>
                  <td className="text-right">{b.gap == null ? '—' : `${b.gap > 0 ? '+' : ''}${Math.round(b.gap)}`}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-sm">{r.verdict}</p>
        </CardContent>
      </Card>

      {r.banners.map((b) => (
        <Alert key={b}>{b}</Alert>
      ))}

      {/* 4–5. Stakes and honesty */}
      <Card>
        <CardHeader>
          <CardTitle>Brier by stakes</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-3 gap-2 text-center">
          {(['low', 'med', 'high'] as const).map((s) => (
            <Stat key={s} label={`${s} · n=${r.byStakes[s].n}`} value={r.byStakes[s].n >= MIN_RESOLVED ? f3(r.byStakes[s].brier) : '—'} />
          ))}
          <p className="col-span-3 text-left text-xs text-muted-foreground">
            High-stakes resolved: {r.highStakesResolved}/15 needed for S3 mastery. External-resolver share:{' '}
            {r.externalResolverShare == null ? '—' : `${Math.round(r.externalResolverShare * 100)}%`}. Can&apos;t-tell:{' '}
            {r.cantTellCount}.
          </p>
        </CardContent>
      </Card>

      {/* 6. θ — a trend, never a score */}
      <Card>
        <CardHeader>
          <CardTitle>Ability trend (θ)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {(learners ?? []).length === 0 && <p className="text-sm text-muted-foreground">No drills yet.</p>}
          {(learners ?? []).map((l) =>
            l.n < 20 ? (
              <p key={l.subject} className="text-sm text-muted-foreground">
                {l.subject}: {l.n} answered. Trend shows at 20.
              </p>
            ) : (
              <div key={l.subject}>
                <p className="text-xs text-muted-foreground">{l.subject} · a control signal, not a measure of you</p>
                <ThetaChart points={l.history} />
              </div>
            ),
          )}
        </CardContent>
      </Card>

      {/* 7. Retention */}
      {modules && modules.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Modules (last 30 attempts)</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-1 text-sm">
              {modules.map((m) => (
                <li key={m.id} className="flex justify-between">
                  <span>
                    {m.id} <span className="text-muted-foreground">· {m.title}</span>
                  </span>
                  <span className="tabular-nums text-muted-foreground">
                    {m.status} · {m.accuracy == null ? '—' : `${Math.round(m.accuracy * 100)}%`} of {m.n}
                  </span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* 8. Streak — last, smallest */}
      {streak && (
        <p className="text-center text-xs text-muted-foreground">
          Streak {streak.current} · longest {streak.longest}
        </p>
      )}
    </div>
  );
}

function Stat({ label, value, hint, strong }: { label: string; value: string; hint?: string; strong?: boolean }) {
  return (
    <div>
      <div className={cn('tabular-nums', strong ? 'text-xl font-semibold' : 'text-base')}>{value}</div>
      <div className="text-[11px] text-muted-foreground">{label}</div>
      {hint && <div className="text-[10px] text-muted-foreground/70">{hint}</div>}
    </div>
  );
}
