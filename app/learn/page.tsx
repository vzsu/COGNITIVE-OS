'use client';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { GradeBadge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getDB } from '@/lib/store/db';

export default function LearnPage() {
  return (
    <Suspense>
      <Learn />
    </Suspense>
  );
}

function Learn() {
  const id = useSearchParams().get('id');
  const cards = useLiveQuery(() => getDB().cards.toArray(), []);
  const subjects = useLiveQuery(() => getDB().subjects.toArray(), []);
  if (!cards) return null;

  const card = id ? cards.find((c) => c.id === id) : null;
  if (card)
    return (
      <article className="space-y-4">
        <Link href="/learn" className="text-xs text-muted-foreground underline">
          ← All cards
        </Link>
        <header className="space-y-2">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>
              {card.subject} · {card.module} · {card.id}
            </span>
            <GradeBadge grade={card.evidenceGrade} />
          </div>
          <h1 className="text-lg font-semibold leading-snug">{card.title}</h1>
        </header>
        <Section title="Mechanism">{card.mechanism}</Section>
        <Section title="Source">
          {card.source.author}, <em>{card.source.work}</em> ({card.source.year})
          {card.source.note && <span className="text-muted-foreground"> — {card.source.note}</span>}
        </Section>
        <Section title="Counter">{card.counter}</Section>
        <Section title="Real use">{card.realUse}</Section>
      </article>
    );

  const bySubject = new Map<string, typeof cards>();
  for (const c of cards) bySubject.set(c.subject, [...(bySubject.get(c.subject) ?? []), c]);
  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold tracking-tight">Concept cards</h1>
      <p className="text-xs text-muted-foreground">Read in order: mechanism → source → counter → real use.</p>
      {[...bySubject.entries()].map(([s, cs]) => (
        <Card key={s}>
          <CardHeader>
            <CardTitle>
              {s} · {subjects?.find((x) => x.id === s)?.title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="divide-y divide-border">
              {cs.map((c) => (
                <li key={c.id}>
                  <Link href={`/learn?id=${c.id}`} className="flex min-h-12 items-center justify-between gap-3 py-2 text-sm">
                    <span>{c.title}</span>
                    <GradeBadge grade={c.evidenceGrade} />
                  </Link>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-1">
      <h2 className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{title}</h2>
      <p className="text-[15px] leading-relaxed">{children}</p>
    </section>
  );
}
