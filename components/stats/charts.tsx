'use client';
// Lazy-loaded: Recharts is the heaviest import and Stats is the screen opened least.
import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { BandRow } from '@/lib/engine/calibration';

const axis = { stroke: 'var(--muted-foreground)', fontSize: 11, tickLine: false };
const tooltip = {
  contentStyle: { background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 },
  labelStyle: { color: 'var(--foreground)' },
};

export function CalibrationChart({ bands }: { bands: BandRow[] }) {
  const data = bands.map((b) => ({
    band: `${b.lo}–${b.hi}`,
    Stated: b.n ? Math.round(b.meanStated!) : null,
    Actual: b.n ? Math.round(b.actual!) : null,
    thin: b.thin,
  }));
  return (
    <div className="h-52 w-full" role="img" aria-label="Stated confidence versus actual accuracy by band">
      <ResponsiveContainer>
        <BarChart data={data} margin={{ top: 8, right: 4, left: -24, bottom: 0 }} barGap={2}>
          <CartesianGrid vertical={false} stroke="var(--border)" />
          <XAxis dataKey="band" {...axis} />
          <YAxis domain={[0, 100]} {...axis} />
          <Tooltip {...tooltip} cursor={{ fill: 'var(--muted)' }} formatter={(v) => `${v}%`} />
          <Legend wrapperStyle={{ fontSize: 11 }} />
          <Bar dataKey="Stated" fill="var(--chart-2)" radius={[3, 3, 0, 0]} />
          <Bar dataKey="Actual" fill="var(--chart-1)" radius={[3, 3, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ThetaChart({ points }: { points: { ts: number; theta: number }[] }) {
  const data = points.map((p, i) => ({ i: i + 1, theta: Number(p.theta.toFixed(2)) }));
  return (
    <div className="h-36 w-full" role="img" aria-label="Ability estimate trend">
      <ResponsiveContainer>
        <LineChart data={data} margin={{ top: 8, right: 4, left: -24, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke="var(--border)" />
          <XAxis dataKey="i" {...axis} />
          <YAxis {...axis} />
          <Tooltip {...tooltip} />
          <Line type="monotone" dataKey="theta" stroke="var(--chart-2)" dot={false} strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
