'use client';
import { cn } from '@/lib/utils';

export function ToggleGroup<T extends string | number>({
  value,
  onChange,
  options,
  className,
  itemClassName,
  label,
}: {
  value: T | null;
  onChange: (v: T) => void;
  options: { value: T; label: string }[];
  className?: string;
  itemClassName?: string;
  label: string;
}) {
  return (
    <div role="radiogroup" aria-label={label} className={cn('flex w-full gap-1 rounded-lg border border-border p-1', className)}>
      {options.map((o) => (
        <button
          key={String(o.value)}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          onClick={() => onChange(o.value)}
          className={cn(
            'min-h-11 flex-1 rounded-md px-2 text-sm transition-colors duration-150',
            value === o.value ? 'bg-foreground text-background' : 'text-muted-foreground hover:bg-muted',
            itemClassName,
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
