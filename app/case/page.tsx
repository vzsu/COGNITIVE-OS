'use client';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/input';
import { ToggleGroup } from '@/components/ui/toggle-group';
import { DAY_MS } from '@/lib/engine/exposure';
import { CASE_LADDER_DAYS } from '@/lib/engine/schedule';
import type { CaseAnswer, CaseKey, CasePrompt } from '@/lib/engine/types';
import { useNow } from '@/lib/hooks/data';
import { fetchCaseKey } from '@/lib/store/content';
import { getDB } from '@/lib/store/db';
import { cases as caseRepo } from '@/lib/store/repos';
import { fmtDate, fmtDuration } from '@/lib/utils';

export default function CasePage() {
  return (
    <Suspense>
      <CaseRouter />
    </Suspense>
  );
}

/** Fixed 7/21/60 ladder from the first scored attempt — a convention, not a result. */
function nextDue(answers: CaseAnswer[]): number | null {
  const scored = answers.filter((a) => a.scoredAt != null);
  if (scored.length === 0) return null;
  const d = CASE_LADDER_DAYS[scored.length - 1];
  return d == null ? null : scored[0].submittedAt + d * DAY_MS;
}

function CaseRouter() {
  const id = useSearchParams().get('id');
  const now = useNow();
  const list = useLiveQuery(() => getDB().cases.toArray(), []);
  const answers = useLiveQuery(() => getDB().caseAnswers.toArray(), []);
  if (!list || !answers) return null;
  const c = id ? list.find((x) => x.id === id) : null;
  if (c) return <CaseView c={c} answers={answers.filter((a) => a.caseId === c.id).sort((a, b) => a.submittedAt - b.submittedAt)} now={now} />;

  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold tracking-tight">Case studies</h1>
      <ul className="divide-y divide-border">
        {list.map((x) => {
          const as = answers.filter((a) => a.caseId === x.id).sort((a, b) => a.submittedAt - b.submittedAt);
          const due = nextDue(as);
          const pending = as.find((a) => a.scoredAt == null);
          return (
            <li key={x.id}>
              <Link href={`/case?id=${x.id}`} className="flex min-h-16 flex-col justify-center gap-1 py-2">
                <span className="text-sm">{x.title}</span>
                <span className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                  <span>
                    {x.subject} · level {x.level}
                  </span>
                  {x.needsReview && <Badge variant="seen">needs your review</Badge>}
                  {pending && <span>{pending.unlocksAt > now ? `locked · ${fmtDuration(pending.unlocksAt - now)}` : 'ready to score'}</span>}
                  {!pending && due && <span>next {due <= now ? 'due now' : fmtDate(due)}</span>}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function CaseView({ c, answers, now }: { c: CasePrompt; answers: CaseAnswer[]; now: number }) {
  const pending = answers.find((a) => a.scoredAt == null);
  const due = nextDue(answers);
  const canWrite = !pending && (answers.length === 0 || (due != null && due <= now));

  return (
    <div className="space-y-4">
      <Link href="/case" className="text-xs text-muted-foreground underline">
        ← All cases
      </Link>
      <h1 className="text-lg font-semibold leading-snug">{c.title}</h1>

      {pending ? (
        pending.unlocksAt > now ? (
          <Locked until={pending.unlocksAt} now={now} />
        ) : (
          <Unlocked c={c} answer={pending} />
        )
      ) : canWrite ? (
        <Write c={c} />
      ) : (
        <Card>
          <CardContent className="pt-4 text-sm">
            Last score {answers[answers.length - 1]?.totalScore}/10.{' '}
            {due ? `Next attempt ${fmtDate(due)} (7 / 21 / 60-day ladder).` : 'Ladder complete.'}
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function Prompt({ c }: { c: CasePrompt }) {
  return (
    <div className="space-y-3 text-[15px] leading-relaxed">
      <p>{c.situation}</p>
      <blockquote className="border-l-2 border-border pl-3 italic">{c.dialogue}</blockquote>
      <p className="text-sm">
        <span className="text-muted-foreground">The log you wrote: </span>
        {c.wrongLog}
      </p>
    </div>
  );
}

// Phase 1. The rubric is not in the DOM — and not fetched.
function Write({ c }: { c: CasePrompt }) {
  const [text, setText] = useState('');
  return (
    <div className="space-y-4">
      <Prompt c={c} />
      <form
        className="space-y-2"
        onSubmit={async (e) => {
          e.preventDefault();
          await caseRepo.submit(c.id, text);
        }}
      >
        <Textarea
          aria-label="Your answer"
          className="min-h-48"
          placeholder={'What is wrong with the log?\n3 observations it should have had.\nThe inference, stated properly.\nWhat you would do next — and what they were feeling and protecting.'}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <Button type="submit" className="w-full" disabled={!text.trim()}>
          Submit — unlocks in 24h
        </Button>
      </form>
    </div>
  );
}

function Locked({ until, now }: { until: number; now: number }) {
  return (
    <Card>
      <CardContent className="space-y-2 pt-4">
        {[80, 95, 70, 88].map((w) => (
          <div key={w} className="h-3 animate-pulse rounded bg-muted" style={{ width: `${w}%` }} />
        ))}
        <p className="pt-2 text-sm text-muted-foreground">Unlocks in {fmtDuration(until - now)}</p>
      </CardContent>
    </Card>
  );
}

// Phase 2: your answer → model analysis → rubric, one dimension at a time.
function Unlocked({ c, answer }: { c: CasePrompt; answer: CaseAnswer }) {
  const [step, setStep] = useState(0);
  const [key, setKey] = useState<CaseKey | null>(null);
  const [scores, setScores] = useState<number[]>([]);
  useEffect(() => {
    if (step >= 1 && !key) fetchCaseKey(c.id).then(setKey);
  }, [step, key, c.id]);

  if (step === 0)
    return (
      <div className="space-y-4">
        <p className="text-xs text-muted-foreground">Step 1 of 3 · read what you wrote first</p>
        <p className="whitespace-pre-wrap rounded-lg bg-card p-3 text-[15px] leading-relaxed">{answer.answerText}</p>
        <Button className="w-full" onClick={() => setStep(1)}>
          Show the model analysis
        </Button>
      </div>
    );
  if (!key) return <p className="text-sm text-muted-foreground">Loading…</p>;
  if (step === 1)
    return (
      <div className="space-y-4 text-[15px] leading-relaxed">
        <p className="text-xs text-muted-foreground">Step 2 of 3 · model analysis</p>
        <Prompt c={c} />
        <Card>
          <CardHeader>
            <CardTitle>Observations it should have had</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="list-decimal space-y-1 pl-5 text-sm">
              {key.betterObservations.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ol>
          </CardContent>
        </Card>
        <p>{key.analysis}</p>
        <p>
          <span className="text-muted-foreground">Better move: </span>
          {key.betterMove}
        </p>
        <Card>
          <CardHeader>
            <CardTitle>Emotional read</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p><span className="text-muted-foreground">Feeling: </span>{key.emotionalRead.feeling}</p>
            <p><span className="text-muted-foreground">Protecting: </span>{key.emotionalRead.protecting}</p>
            <p><span className="text-muted-foreground">Cost of the misread: </span>{key.emotionalRead.cost}</p>
          </CardContent>
        </Card>
        {c.needsReview && <p className="text-xs text-amber-400">This case hasn&apos;t had its human review yet. Question the emotional read.</p>}
        <Button className="w-full" onClick={() => setStep(2)}>
          Score yourself
        </Button>
      </div>
    );

  const dim = key.rubric[scores.length];
  if (!dim) {
    const total = scores.reduce((a, b) => a + b, 0);
    return (
      <div className="space-y-4">
        <p className="text-sm">Total {total}/10.</p>
        <Button className="w-full" onClick={() => caseRepo.score(answer.id, scores)}>
          Save score
        </Button>
      </div>
    );
  }
  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Step 3 of 3 · dimension {scores.length + 1} of {key.rubric.length}
      </p>
      <h2 className="text-base font-medium">{dim.name}</h2>
      <ul className="space-y-1 text-sm text-muted-foreground">
        <li>0 — {dim.zero}</li>
        <li>1 — {dim.one}</li>
        <li>2 — {dim.two}</li>
      </ul>
      <ToggleGroup<number>
        key={scores.length}
        label={`Score for ${dim.name}`}
        value={null}
        onChange={(v) => setScores([...scores, v])}
        options={[0, 1, 2].map((v) => ({ value: v, label: String(v) }))}
      />
    </div>
  );
}
