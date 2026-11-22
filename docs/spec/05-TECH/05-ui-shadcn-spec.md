# UI spec — shadcn, mobile-first

Phone in one hand, often outdoors, often in sunlight, often with one thumb. Every screen assumes that.

---

## Design rules

| Rule | Detail |
|---|---|
| Dark by default | Matches DRILLDECK; works in low light; cheaper on OLED |
| Tap targets ≥48 px | You will use this with gloves on and dust on the screen |
| One decision per screen | Drill shows one item. No lists of questions |
| Zero guilt copy | No red for misses, no "you failed", no streak-loss drama |
| No scroll on the Rep form | Hard requirement. If it scrolls, the design failed |
| Numbers never shown before they mean something | n<10 → text, not a chart |
| Evidence grade visible on every concept card | A/B/C/D badge, always |

---

## shadcn components used

`card` `button` `input` `textarea` `slider` `calendar` `popover` `badge` `progress` `tabs` `dialog` `sheet` `separator` `skeleton` `sonner` `chart` `alert` `toggle-group`

Nothing else. Every added component is surface area for a design you'll stop liking in a month.

---

## Screens

### Home — `/`
Order top to bottom:

1. **Resolution queue** (if any) — the single most important element on the app. Each entry one line: `who · inference · stated %`. Three buttons inline: **Right / Wrong / Can't tell**. One tap resolves. Nothing else required.
2. **Today** card — day type (A/B/regression), blocks remaining, a `progress` bar.
3. **Streak** — `current · longest`, plus the fixed line **"Never miss twice."** Small type, bottom. Never the largest number on the screen.
4. **Banners** (conditional) — `BANK_LOW`, can't-tell rate, external-resolver share.

```tsx
<Card className="border-l-2 border-l-amber-500/60">
  <CardHeader className="pb-2">
    <CardTitle className="text-sm font-medium">Due to resolve · 3</CardTitle>
  </CardHeader>
  <CardContent className="space-y-3">
    {due.map(r => (
      <div key={r.id} className="space-y-2">
        <p className="text-sm leading-snug">
          <span className="text-muted-foreground">{r.who}</span> — {r.inference}
          <Badge variant="outline" className="ml-2">{r.confidence}%</Badge>
        </p>
        <ToggleGroup type="single" onValueChange={v => resolve(r.id, v)} className="w-full">
          <ToggleGroupItem value="right"      className="flex-1 h-11">Right</ToggleGroupItem>
          <ToggleGroupItem value="wrong"      className="flex-1 h-11">Wrong</ToggleGroupItem>
          <ToggleGroupItem value="cant_tell"  className="flex-1 h-11">Can't tell</ToggleGroupItem>
        </ToggleGroup>
      </div>
    ))}
  </CardContent>
</Card>
```

---

### Drill — `/drill`
One item, full screen.

```
┌──────────────────────────────┐
│ ●●●●●○○○○○○○○○○○○    7/18   │  progress, no timer
│                              │
│ [S1 · M3]        [review]    │  subject badge, review badge if applicable
│                              │
│ Bemetara ka ek contractor    │
│ demo ke baad do hafte quiet  │
│ hai. Aapne log kiya:         │
│ "interested nahi hai."       │
│ Is inference mein sabse      │
│ badi dikkat kya hai?         │
│                              │
│ ┌──────────────────────────┐ │
│ │ A  Do hafta kam time hai │ │  each ≥56px tall
│ └──────────────────────────┘ │
│ ┌──────────────────────────┐ │
│ │ B  "Interested nahi..."  │ │
│ └──────────────────────────┘ │
│ ... C, D                     │
└──────────────────────────────┘
```

**After answering:**
- Correct → option turns `emerald-600/20`, explanation slides up, auto-advance after 1.2 s (tap to advance sooner)
- Wrong → your pick `neutral-500/20` (**not red**), correct one `emerald-600/20`, explanation stays until tapped
- Explanation always shows the source line and the evidence-grade badge

**No timer displayed.** `responseMs` is recorded for the FSRS rating map, never shown. A visible timer turns thinking into racing.

---

### Daily Rep — `/rep`
**One screen. No scrolling. Non-negotiable.**

```
┌──────────────────────────────┐
│ Who / where                  │
│ [___________________________]│
│                              │
│ What did you see or hear?    │
│ [1 _________________________]│
│ [2 _________________________]│
│ [3 _________________________]│
│   ⚠ "That's a judgement, not │  inline, amber, on blur only
│     an observation. What did │
│     you SEE or HEAR?"        │
│                              │
│ Your inference               │
│ [___________________________]│
│                         142/200│
│                              │
│ How confident?               │
│ ──────────●───────────  78%  │  no default position until touched
│                              │
│ Check by      Stakes         │
│ [29 Nov ▾]    [low|med|high] │
│                              │
│ Resolved by:  [fact | me]    │
│                              │
│       [      Save      ]     │
└──────────────────────────────┘
```

Confidence slider: renders with **no thumb** until first touch. `value === null` → Save disabled with helper text "Pick a confidence". Forcing the choice is the point; a default of 75% would be the app's prediction, not yours.

Adjective guard: fires on blur, `text-amber-500`, `aria-live="polite"`, **never blocks Save.**

```ts
// lib/engine/adjectiveGuard.ts
export const JUDGEMENT_WORDS = [
  'nervous','confident','rude','arrogant','interested','uninterested','sad','happy',
  'aggressive','shady','honest','dishonest','desperate','serious','casual','professional',
  'unprofessional','keen','cold','warm','suspicious','genuine','fake','lying','bored',
  'excited','angry','upset','friendly','hostile','defensive','evasive',
];
export function scan(text: string): string[] {
  const t = text.toLowerCase();
  return JUDGEMENT_WORDS.filter(w => new RegExp(`\\b${w}\\b`).test(t));
}
```

Extend with the S5 tell-word list once that subject unlocks: `fidget, gaze, eye contact, body language, micro expression, touched his nose`.

---

### Case — `/case/[id]`
Two phases, hard-separated.

**Phase 1 (write).** Situation + dialogue at top, `textarea` below, Submit. **The rubric is not in the DOM.** Not hidden with CSS — not fetched.

**Phase 2 (unlocked at +24 h).** Three steps, each a separate screen:
1. Your answer, as you wrote it. Read it first.
2. The model analysis.
3. Rubric, scored one dimension at a time — `toggle-group` 0/1/2, next dimension only after the current one is scored.

Locked state shows a `Card` with `Skeleton` rows and `"Unlocks in 14h 20m"`.

---

### Palace — `/palace`
- List of palaces, each with locus count and `restUntil` state (`Badge variant="secondary"` "resting · 9d")
- **Walk mode**: locus label shown, content hidden behind a tap, self-score at the end on a `slider` 0–10, duration recorded
- **Encode mode**: locus list with a text field per locus for content + image
- Attempting to load a resting palace → `Dialog` explaining interference (S2 C1) with an override that logs

---

### Stats — `/stats`
Order is fixed and deliberate (see `04-TESTING/04`): Brier + decomposition → band chart → verdict line → Brier by stakes → external-resolver share → θ trend → retention → streak (last, smallest).

Below n=10 the whole screen is one line of text.

```tsx
const chartConfig = {
  stated: { label: 'Stated',  color: 'hsl(var(--chart-2))' },
  actual: { label: 'Actual',  color: 'hsl(var(--chart-1))' },
} satisfies ChartConfig;
```

Lazy-load this route. Recharts is the heaviest thing in the bundle and it is the screen you open least.

---

### Settings — `/settings`
Export JSON · Import JSON (merge) · adjective wordlist editor · `TARGET_P` (default 0.85, with one line explaining it's tunable and why) · cooldown days · theme.

---

## Colour

| Use | Token | Note |
|---|---|---|
| Correct | `emerald-600/20` bg, `emerald-400` text | |
| Your wrong pick | `neutral-500/20` | **never red** |
| Attention (guard, bank-low) | `amber-500` | the only warning colour in the app |
| Review badge | `sky-500/20` | |
| Evidence A/B | `emerald` / `sky` | |
| Evidence C/D | `amber` / `neutral` | D should look unimpressive. It is |

Red appears nowhere. A wrong answer at the 85% target band is the system working correctly — colouring it as failure contradicts the entire design.

---

## Motion
`transition-colors duration-150` on answer reveal. Nothing else. No confetti, no celebration animation, no haptic on streak. Every one of those is a dopamine hook that will eventually drive you to log junk reps to get it.
