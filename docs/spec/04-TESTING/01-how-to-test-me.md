# How to test me

Four instruments, four different things measured. Most study apps have one and pretend it covers everything.

| Instrument | Measures | Cadence | Scored by |
|---|---|---|---|
| **MCQ drill** | Recognition + discrimination | Daily | Engine, instant |
| **Case study** | Application under ambiguity | Day B | Rubric, self-scored after a 24h delay |
| **Field rep** | Does any of it survive contact with real people | Daily | Reality, at the check-by date |
| **Calibration** | Is your confidence meaningful | Continuous | Brier + band decomposition |

**Only the field rep can fail you on the thing that matters.** The other three are diagnostics on the way there.

---

## Test blueprint — table of specifications

Every mastery test is built from this grid, not assembled ad hoc.

| Cognitive level | Share | Form | What it proves |
|---|---|---|---|
| Recall the source | 20% | MCQ | You know where the claim came from and can't be sold a fake one |
| Discriminate | 27% | MCQ, near-miss pairs | You can tell the real concept from its popular imitation |
| Apply | 27% | Short scenario MCQ | You can pick the right move in a described situation |
| Diagnose | 17% | Trap scenario | You don't take the obvious answer |
| Adversarial | 10% | Principle conflict | You can say which rule dominates and why |

**On Bloom's taxonomy:** it is the usual source for grids like this and its hierarchy has never been convincingly validated as a real cognitive ordering. This grid is a practical authoring tool, not a model of cognition. Treat the percentages as a mix that forces variety, not as a theory.

---

## Pass bars

| Gate | Bar | Why this number |
|---|---|---|
| Module pass | ≥80% on 30 items, no more than 1 wrong in the recall-source band | 80% leaves room for genuine edge cases; source errors are non-negotiable because they're how you get sold pseudoscience later |
| Subject mastery | Module pass + the subject's own field criterion | The field criterion is the real gate. See each subject's §9 |
| Calibration gate | ≥40 resolved reps, Brier ≤0.18 | n=40 is the minimum for band-level reads to be worth anything, and it's still thin |
| Block advance | Prior subject's gate passed | Prevents breadth-as-procrastination |

---

## What must NOT be scored

| Don't score | Why |
|---|---|
| Streak length | Goodhart. You'll log junk reps to protect it. Display it, never gate on it |
| Time spent | Rewards sitting, not thinking |
| Number of reps | Rewards easy reps. Gate on **resolved** reps with stakes tags instead |
| Self-rated confidence in your own answer on an MCQ | Confidence is the thing being measured elsewhere; letting it into the score corrupts both |

---

## The 24-hour rubric delay (case studies)

When you submit a case-study answer, the rubric stays locked for 24 hours.

**Why.** Reading a rubric immediately after writing produces hindsight agreement — "yes, that's basically what I said" — which is Fischhoff's creeping determinism (*JEP:HPP* 1(3):288–299, 1975) applied to your own answer. A day's gap means you re-read your own words as a stranger would.

**Mechanics.** On unlock, the app shows your answer first, the rubric second, in that order, on separate screens. You score each rubric dimension before seeing the next.

---

## Case-study scoring rubric (5 dimensions, 0–2 each)

| Dimension | 0 | 1 | 2 |
|---|---|---|---|
| **Observations separated from judgement** | Adjectives throughout | Mixed | Clean facts, judgement stated separately |
| **Hypothesis set** | One explanation | Two | Three+, including an uncomfortable one |
| **Diagnostic evidence identified** | None | Named but not justified | Named with why it separates hypotheses |
| **Confidence stated** | None | A vague word | A number with a resolution condition |
| **Emotional read** | Absent, or only logical | What they felt | What they felt, what they were protecting, what the misread cost |

Pass = 7/10. Below 5 = redo the case after a week, not immediately.

**The emotional-read dimension carries equal weight to the analytic ones on purpose.** Getting the logic right and the person wrong is the specific failure this whole system is built to correct.

---

## Self-grading is the weak point — say so

You are the forecaster and the judge. That is a real methodological problem and no app design fully fixes it.

Three partial mitigations, all implemented:

1. **External resolvers preferred.** A rep resolved by "money moved / didn't" or "he called / didn't" is worth more than one resolved by your impression. The app asks for the resolver type and reports what share were external.
2. **Pre-commitment.** The resolution condition is written before the outcome and is not editable after. Edits are versioned and visible.
3. **The human reviewer** (required for S7, recommended for everything). Once a month, someone else reads 5 of your reps and says where you're kidding yourself.

If your external-resolver share drops below 50%, the Stats screen says so plainly. A system scored entirely by your own impression is a mirror, not an instrument.
