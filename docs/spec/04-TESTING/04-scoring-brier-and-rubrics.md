# Scoring: Brier, bands, and the verdict line

---

## Brier score

For each resolved rep: `(p − o)²`, where `p` is stated probability (0.50–0.99) and `o` is 1 (Right) or 0 (Wrong). "Can't tell" is **excluded** from the score and counted separately.

```
BS = (1/n) · Σ (pᵢ − oᵢ)²
```

Source: Glenn W. Brier, *Monthly Weather Review* 78(1):1–3 (1950).

| BS | Reading |
|---|---|
| 0.00 | Perfect (you will never see this) |
| ≤0.18 | The mastery bar for S3 |
| 0.25 | What you get by saying 50% to everything |
| >0.30 | Confidently wrong, repeatedly |

---

## The decomposition — do not ship the headline number alone

Murphy's decomposition (Allan H. Murphy, "A new vector partition of the probability score", *Journal of Applied Meteorology* 12(4):595–600, 1973) splits the Brier score three ways:

```
BS = reliability − resolution + uncertainty
```

| Component | Meaning | What a bad value means |
|---|---|---|
| **Reliability** (calibration) | When you say 70%, does it happen 70% of the time? Lower is better | Your numbers don't mean what they say |
| **Resolution** | Do your forecasts vary from the base rate in a way that tracks outcomes? Higher is better | You're just restating the base rate — safe and useless |
| **Uncertainty** | Base-rate variance of the outcomes. Not under your control | — |

**Why this matters to you specifically.** Hedging everything to 55–65% gives you an excellent-looking Brier score with near-zero resolution. Without the decomposition on screen, you would optimise straight into that trap and think you were improving. Goodhart's law, applied to your own training system — see S8 C5.

The Stats screen shows all three. The headline number is never displayed alone.

---

## Band table

Bands: 50–59, 60–69, 70–79, 80–89, 90–99.

| Column | Value |
|---|---|
| n | resolved reps in band |
| actual | % that came true |
| midpoint | 55 / 65 / 75 / 85 / 95 |
| gap | actual − midpoint |

Bands with n<8 are shown greyed with "thin" and excluded from the mastery check.

---

## The verdict line — computed, never hardcoded

One plain sentence under the chart. Pseudocode:

```ts
function verdict(bands: Band[], totalResolved: number): string {
  if (totalResolved < 10)
    return `${totalResolved} resolved. Need 10 before this means anything.`;

  const scored = bands.filter(b => b.n >= 8);
  if (scored.length === 0)
    return `${totalResolved} resolved, but no band has 8 yet. Keep going.`;

  const worst = scored.reduce((a, b) =>
    Math.abs(b.actual - b.mid) > Math.abs(a.actual - a.mid) ? b : a);

  if (Math.abs(worst.actual - worst.mid) < 8)
    return `Calibrated within 8 points across every band with enough data. Nothing to fix here.`;

  const dir = worst.actual < worst.mid ? "overconfident" : "underconfident";
  return `At ${worst.mid}% you're right ${Math.round(worst.actual)}% of the time. You're ${dir} in that band.`;
}
```

**Never hardcode the verdict.** A hardcoded "you're overconfident" is the app telling you something about people in general, not about you — which is exactly the Forer effect (S5 C6) built into your own instrument.

---

## Gating rules

| Condition | Behaviour |
|---|---|
| `resolvedCount < 10` | No chart, no score. Text only: `"n resolved. Need 10 before this means anything."` |
| `band.n < 8` | Row greyed, marked "thin", excluded from mastery check |
| `cantTellRate > 0.25` | Banner: `"X% of your reps resolve as can't-tell. Your inferences aren't falsifiable — see S1 C5."` |
| `externalResolverShare < 0.50` | Banner: `"Under half your reps were resolved by an external fact. You're mostly scoring your own impressions."` |

---

## Stakes tagging

Every rep is tagged `low` / `med` / `high` at creation.

| Tag | Definition |
|---|---|
| low | Nothing changes either way |
| med | Affects how you spend a day or a conversation |
| high | Money, a relationship, or a decision you can't easily reverse |

The Stats screen shows Brier **by stakes tier**. If your low-stakes Brier is 0.12 and your high-stakes is 0.31, your calibration training is working on exactly the predictions that don't matter — the specific failure S3 §10 warns about. S3 mastery requires ≥15 resolved high-stakes reps.

---

## MCQ scoring

Simple and separate. Per module: `correct / attempted`, over the most recent 30 attempts only (not lifetime — lifetime accuracy hides decay).

Module state:

| State | Condition |
|---|---|
| `learning` | <30 attempts |
| `passed` | ≥30 attempts, ≥80% on last 30 |
| `decayed` | was `passed`, now <70% on last 30, **or** a regression-day failure |

`decayed` re-enters the module at 25% weight and flags its concept card on the Learn screen. See `02-DAILY-OS/03`.

---

## What the Stats screen shows, in order

1. Brier, with reliability / resolution / uncertainty beside it
2. Band table + bar chart: stated confidence vs actual accuracy
3. The computed verdict line
4. Brier by stakes tier
5. External-resolver share
6. θ (your ability estimate) over time, per subject
7. Retention: % of `passed` modules still passing
8. Streak — **last**, and never as a score

Order is deliberate. Accuracy first, honesty second, engagement metrics last and smallest.
