'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/drill', label: 'Drill' },
  { href: '/rep', label: 'Rep' },
  { href: '/learn', label: 'Learn' },
  { href: '/stats', label: 'Stats' },
  { href: '/more', label: 'More' },
];

export function Nav() {
  const path = usePathname();
  const active = (h: string) => (h === '/' ? path === '/' : path.startsWith(h) || (h === '/more' && ['/case', '/palace', '/review', '/settings'].some((p) => path.startsWith(p))));
  return (
    <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-20 border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur">
      <ul className="mx-auto flex max-w-md">
        {LINKS.map((l) => (
          <li key={l.href} className="flex-1">
            <Link
              href={l.href}
              aria-current={active(l.href) ? 'page' : undefined}
              className={cn(
                'flex h-14 items-center justify-center text-xs transition-colors duration-150',
                active(l.href) ? 'font-semibold text-foreground' : 'text-muted-foreground',
              )}
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
