import Link from 'next/link';

const LINKS = [
  { href: '/case', label: 'Case studies', note: 'Day B · write first, rubric unlocks after 24h' },
  { href: '/palace', label: 'Memory palace', note: 'Encode, walk, rest' },
  { href: '/review', label: 'Weekly review', note: 'Sunday · five questions' },
  { href: '/settings', label: 'Settings', note: 'Export, import, tuning' },
];

export default function More() {
  return (
    <ul className="divide-y divide-border">
      {LINKS.map((l) => (
        <li key={l.href}>
          <Link href={l.href} className="flex min-h-16 flex-col justify-center">
            <span className="text-sm font-medium">{l.label}</span>
            <span className="text-xs text-muted-foreground">{l.note}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
