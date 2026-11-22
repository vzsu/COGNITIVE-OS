'use client';
import { useLiveQuery } from 'dexie-react-hooks';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input, Label, Textarea } from '@/components/ui/input';
import { ToggleGroup } from '@/components/ui/toggle-group';
import { JUDGEMENT_WORDS } from '@/lib/engine/adjectiveGuard';
import { DEFAULT_TARGET_P } from '@/lib/engine/elo';
import { useSettings } from '@/lib/hooks/data';
import { getDB } from '@/lib/store/db';
import { exportAll, importAll } from '@/lib/store/repos';
import { setSetting } from '@/lib/store/settings';
import { fmtDate, fromDateInput, toDateInput } from '@/lib/utils';

export default function SettingsPage() {
  const s = useSettings();
  const subjects = useLiveQuery(() => getDB().subjects.toArray(), []);
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [words, setWords] = useState('');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    if (s) setWords(s.guardWords.join(', '));
  }, [s?.guardWords.join()]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    try {
      setTheme(localStorage.getItem('mindos.theme') === 'light' ? 'light' : 'dark');
    } catch {}
  }, []);

  if (!s) return null;

  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold tracking-tight">Settings</h1>

      <Card>
        <CardHeader>
          <CardTitle>Backup</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-xs text-muted-foreground">
            There is no server. Clearing site data loses everything. Last export:{' '}
            {s.lastExportAt ? fmtDate(s.lastExportAt) : 'never'}.
          </p>
          <div className="grid grid-cols-2 gap-2">
            <Button
              onClick={async () => {
                const data = await exportAll();
                const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
                const a = document.createElement('a');
                a.href = URL.createObjectURL(blob);
                a.download = `mindos-${toDateInput(Date.now())}.json`;
                a.click();
                URL.revokeObjectURL(a.href);
                setMsg('Exported.');
              }}
            >
              Export JSON
            </Button>
            <Button variant="outline" onClick={() => fileRef.current?.click()}>
              Import (merge)
            </Button>
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              try {
                const sum = await importAll(JSON.parse(await f.text()));
                const parts = Object.entries(sum).map(([k, v]) => `${k} +${v.added}/~${v.updated}`);
                setMsg(`Merged. ${parts.join(' · ') || 'Nothing new.'}`);
              } catch (err) {
                setMsg(`Import failed: ${(err as Error).message}`);
              }
              e.target.value = '';
            }}
          />
          <p className="text-xs text-muted-foreground">Import merges by id; newest wins. It never replaces what you have.</p>
          {msg && <p className="text-sm" aria-live="polite">{msg}</p>}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Block</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Label htmlFor="block">Current 8-week block started</Label>
          <Input
            id="block"
            type="date"
            value={s.blockStart ? toDateInput(s.blockStart) : ''}
            onChange={(e) => setSetting('blockStart', e.target.value ? fromDateInput(e.target.value) - 86399000 : null)}
          />
          <p className="text-xs text-muted-foreground">Weeks 4 and 8 are deloads: drill size is capped. No override.</p>
          <fieldset className="space-y-1">
            <legend className="text-xs font-medium text-muted-foreground">Unlocked subjects</legend>
            {subjects?.map((sub) => (
              <label key={sub.id} className="flex min-h-11 items-center gap-3 text-sm">
                <input
                  type="checkbox"
                  className="h-5 w-5"
                  checked={s.unlockedSubjects.includes(sub.id)}
                  onChange={(e) =>
                    setSetting(
                      'unlockedSubjects',
                      e.target.checked ? [...s.unlockedSubjects, sub.id] : s.unlockedSubjects.filter((x) => x !== sub.id),
                    )
                  }
                />
                {sub.id} · {sub.title}
                <span className="ml-auto text-xs text-muted-foreground">block {sub.block}</span>
              </label>
            ))}
          </fieldset>
          <p className="text-xs text-muted-foreground">
            No new primary subject until the prior gate passes. Starting six things and finishing none is the known failure mode.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Engine</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Label htmlFor="tp">Target success rate (TARGET_P)</Label>
          <Input
            id="tp"
            type="number"
            min={0.7}
            max={0.95}
            step={0.01}
            value={s.targetP}
            onChange={(e) => {
              const v = Number(e.target.value);
              if (v >= 0.7 && v <= 0.95) setSetting('targetP', v);
            }}
          />
          <p className="text-xs text-muted-foreground">
            Default {DEFAULT_TARGET_P}. Derived for machine learners on binary tasks (Wilson et al., 2019), not for humans on
            MCQs — a tunable constant. Compare 0.80 / 0.90 on your own data after a few hundred attempts.
          </p>
          <Label htmlFor="cd">Cooldown days</Label>
          <Input
            id="cd"
            type="number"
            min={7}
            max={60}
            value={s.cooldownDays}
            onChange={(e) => {
              const v = Math.round(Number(e.target.value));
              if (v >= 7 && v <= 60) setSetting('cooldownDays', v);
            }}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Adjective guard words</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Textarea aria-label="Guard words, comma separated" value={words} onChange={(e) => setWords(e.target.value)} />
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              onClick={() =>
                setSetting(
                  'guardWords',
                  words.split(',').map((w) => w.trim().toLowerCase()).filter(Boolean),
                )
              }
            >
              Save words
            </Button>
            <Button variant="ghost" onClick={() => setSetting('guardWords', JUDGEMENT_WORDS)}>
              Reset
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Theme</CardTitle>
        </CardHeader>
        <CardContent>
          <ToggleGroup<'dark' | 'light'>
            label="Theme"
            value={theme}
            onChange={(t) => {
              setTheme(t);
              try {
                localStorage.setItem('mindos.theme', t);
              } catch {}
              if (t === 'light') document.documentElement.dataset.theme = 'light';
              else delete document.documentElement.dataset.theme;
            }}
            options={[
              { value: 'dark', label: 'Dark' },
              { value: 'light', label: 'Light' },
            ]}
          />
        </CardContent>
      </Card>
    </div>
  );
}
