import { cn } from '@/lib/utils';
import type { HTMLAttributes } from 'react';

/** Amber is the only warning colour in the app. Red appears nowhere. */
export const Alert = ({ className, ...p }: HTMLAttributes<HTMLDivElement>) => (
  <div role="status" className={cn('rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-sm text-amber-300', className)} {...p} />
);
