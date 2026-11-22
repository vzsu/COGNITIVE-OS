import { cn } from '@/lib/utils';
import type { HTMLAttributes } from 'react';

type Variant = 'outline' | 'secondary' | 'review' | 'seen' | 'A' | 'B' | 'C' | 'D';
const styles: Record<Variant, string> = {
  outline: 'border border-border text-foreground',
  secondary: 'bg-muted text-muted-foreground',
  review: 'bg-sky-500/20 text-sky-300',
  seen: 'bg-amber-500/15 text-amber-400',
  A: 'bg-emerald-600/20 text-emerald-400',
  B: 'bg-sky-500/20 text-sky-300',
  C: 'bg-amber-500/15 text-amber-400',
  D: 'bg-neutral-500/20 text-neutral-400',
};

export function Badge({ className, variant = 'outline', ...p }: HTMLAttributes<HTMLSpanElement> & { variant?: Variant }) {
  return (
    <span
      className={cn('inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium whitespace-nowrap', styles[variant], className)}
      {...p}
    />
  );
}

/** Evidence grade, on every concept card. D should look unimpressive. It is. */
export function GradeBadge({ grade }: { grade: string }) {
  const g = (['A', 'B', 'C', 'D'].includes(grade[0]) ? grade[0] : 'D') as 'A' | 'B' | 'C' | 'D';
  return <Badge variant={g} title="Evidence grade">Evidence {grade}</Badge>;
}
