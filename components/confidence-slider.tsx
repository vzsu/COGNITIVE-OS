'use client';
import { useRef } from 'react';
import { cn } from '@/lib/utils';

/**
 * 50–99%, integer. Renders with NO thumb until first touch: a default would be the app's
 * prediction, not yours.
 */
export function ConfidenceSlider({ value, onChange }: { value: number | null; onChange: (v: number) => void }) {
  const track = useRef<HTMLDivElement>(null);
  const MIN = 50;
  const MAX = 99;
  const fromX = (clientX: number) => {
    const r = track.current!.getBoundingClientRect();
    const f = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
    return Math.round(MIN + f * (MAX - MIN));
  };
  const pct = value == null ? 0 : ((value - MIN) / (MAX - MIN)) * 100;
  return (
    <div className="flex items-center gap-3">
      <div
        ref={track}
        role="slider"
        tabIndex={0}
        aria-label="How confident?"
        aria-valuemin={MIN}
        aria-valuemax={MAX}
        aria-valuenow={value ?? undefined}
        aria-valuetext={value == null ? 'Not set' : `${value}%`}
        className="relative h-12 flex-1 cursor-pointer touch-none select-none rounded-md focus-visible:outline-2 focus-visible:outline-ring"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          onChange(fromX(e.clientX));
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) onChange(fromX(e.clientX));
        }}
        onKeyDown={(e) => {
          const step = e.shiftKey ? 5 : 1;
          if (e.key === 'ArrowRight' || e.key === 'ArrowUp') onChange(Math.min(MAX, (value ?? 74) + step));
          else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') onChange(Math.max(MIN, (value ?? 75) - step));
          else return;
          e.preventDefault();
        }}
      >
        <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-muted" />
        {value != null && (
          <>
            <div className="absolute left-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-foreground/60" style={{ width: `${pct}%` }} />
            <div
              className="absolute top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-background bg-foreground shadow"
              style={{ left: `${pct}%` }}
            />
          </>
        )}
      </div>
      <span className={cn('w-12 text-right text-sm tabular-nums', value == null && 'text-muted-foreground')}>
        {value == null ? '—' : `${value}%`}
      </span>
    </div>
  );
}
