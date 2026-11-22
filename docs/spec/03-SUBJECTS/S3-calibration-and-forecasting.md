# S3 — Calibration & forecasting

## 1. Claim
Trains you to attach a number to your confidence and to find out, from your own data, whether that number means anything.

## 2. Evidence grade: **A**
Calibration is measurable (Brier 1950), trainable, and the training effect has been demonstrated at scale. Tetlock & Gardner, *Superforecasting* (2015), reporting the IARPA ACE tournament (2011–2015): a short probabilistic-reasoning training module produced measurable accuracy improvement, and the top performers' edge persisted across years rather than regressing to the mean.

## 3. Terminal objective
Brier score ≤0.18 across ≥40 resolved daily reps, with no confidence band more than 12 points off its own midpoint, by end of block 3.

## 4. Enabling objectives → modules

| M | Objective |
|---|---|
| M1 | Convert a feeling into a number, 50–99% |
| M2 | Compute and read a Brier score |
| M3 | Read a calibration curve; distinguish over/underconfidence from poor resolution |
| M4 | Start from a base rate, then adjust (anchor-and-update) |
| M5 | Use estimative language without hiding behind it (Kent's WEPs) |
| M6 | Update on new evidence without over-updating |
| M7 | Run a post-mortem on a wrong high-confidence call |

## 5. Concept cards

### C1 — Brier score: one number for accuracy and honesty at once
**Mechanism.** BS = mean of (p − o)², where p is your stated probability and o is 1 if it happened, 0 if not. Lower is better. 0 is perfect, 0.25 is what you get by always saying 50%, 1.0 is confidently wrong every time. It punishes confident wrongness far harder than hedged wrongness, which is the whole point.
**Source.** Glenn W. Brier, "Verification of forecasts expressed in terms of probability", *Monthly Weather Review* 78(1):1–3 (1950).
**Evidence grade.** A (it is a definition, and a standard one).
**Real use.** Every resolved rep contributes one (p − o)². The app averages them.
**Counter.** Brier conflates two different things — calibration (are your 70%s right 70% of the time?) and resolution (do you ever say anything other than the base rate?). A forecaster who always states the base rate is perfectly calibrated and useless. The app must show the decomposition, not just the headline number. See `04-TESTING/04`.

### C2 — Calibration is a property of a *band*, not a prediction
**Mechanism.** One prediction cannot be calibrated. Calibration is: of all the times you said 80%, what fraction came true? That requires a pile of 80%s. A single 80% that turned out wrong tells you nothing at all.
**Source.** Lichtenstein, Fischhoff & Phillips, "Calibration of probabilities: The state of the art to 1980", in Kahneman, Slovic & Tversky (eds.), *Judgment Under Uncertainty* (Cambridge, 1982).
**Evidence grade.** A.
**Real use.** The app shows 5 bands (50–59, 60–69, 70–79, 80–89, 90–99) with n, actual %, and gap vs midpoint. No score at all below n=10 total.
**Counter.** With 40 reps spread over 5 bands you have ~8 per band. That is thin. Treat band-level verdicts as suggestive until a band has ~20 of its own.

### C3 — Overconfidence shows up at the top of the range first
**Mechanism.** The typical pattern is that 90% calls come true well under 90% of the time, while 60% calls are roughly right. The high bands are where the damage lives, because that's where you stop hedging and start acting.
**Source.** Lichtenstein, Fischhoff & Phillips (1982); replicated across domains in Moore & Healy, "The trouble with overconfidence", *Psychological Review* 115(2):502–517 (2008), which separates overestimation, overplacement and overprecision.
**Evidence grade.** A.
**Real use.** The app's verdict line is computed, never hardcoded: *"At 90% you're right 61% of the time. You're overconfident in that band."*
**Counter.** Moore & Healy show the direction reverses on easy tasks — people are *under*confident when the task is easy. Don't assume overconfidence; read your own curve.

### C4 — Words of estimative probability
**Mechanism.** "Likely", "probable", "a real possibility" are read as wildly different numbers by different readers. Sherman Kent, running CIA estimates, found his own analysts attached ranges from ~25% to ~75% to the same phrase. The fix: define a word→range table and use it, or just use numbers.
**Source.** Sherman Kent, "Words of Estimative Probability", *Studies in Intelligence* 8(4) (1964), CIA.
**Evidence grade.** B.
**Real use.** When you tell a prospect or a family member "there's a good chance", you have told them nothing. Say the number, or say the range.
**Counter.** Numbers in conversation can read as false precision or as evasion, especially in Hindi-medium business conversation where "pakka ho jayega" is a social move, not a probability claim. Use numbers in your log always; in speech, only where the person will treat them as information.

### C5 — Update, don't swing
**Mechanism.** New evidence should move your number proportionally to how diagnostic it is. Most people do one of two wrong things: ignore the evidence, or abandon the prior entirely on one data point.
**Source.** Tetlock & Gardner, *Superforecasting* (2015), Ch. 7 — superforecasters updated more often and in smaller increments than ordinary forecasters.
**Evidence grade.** B.
**Real use.** Log the update: `70% → 78%` with the one-line reason. The app keeps update history per rep.
**Counter.** Frequent small updating is correlated with accuracy in the ACE data; the causal direction is not clean. People who update often may simply be people who pay attention. Don't update for its own sake.

## 6. Drill types

| Band | Content |
|---|---|
| Recognition | Brier formula; Kent's WEP table; definitions |
| Discrimination | Two calibration curves — which shows overconfidence vs poor resolution |
| Application | Given 6 resolved predictions, compute the Brier score |
| Diagnosis | A forecaster with a good Brier score who is nonetheless useless — explain why |
| Adversarial | Base rate says 20%, vivid specific evidence says 80% — justify a number |

## 7. Field rep
The confidence slider on every Daily Rep. Plus: once a week, one **business** forecast with money attached — "this prospect books by the 30th: 45%" — logged the same way.

## 8. Worked case studies

### Case S3-A — The 90% that cost you three weeks
**Situation.** A Bemetara contractor says on a call:

> *"Bhai, next week pakka setup karwa lenge. Aap number bhej do, main advance bhej deta hoon."*

You log: inference *"he pays advance within 7 days"*, confidence **92%**.

Seven days: nothing. Fourteen: nothing.

**What the resolution teaches.** One wrong 92% proves nothing (C2). The question is what your *other* 90-band calls did. Pull the band: if your 90s are coming true 60% of the time, the problem isn't this contractor, it's that verbal commitment in a sales call is being read by you as near-certainty.

**The base-rate correction (C4, M4).** Of the last 15 prospects who said "pakka" on a call with no money moved, how many paid within 7 days? That number — not his tone — is the starting point. Then adjust for anything genuinely diagnostic: did he ask for the account details unprompted? Did he name a date himself or echo yours?

**The number you should have written.** If your own log says 4/15 pay within 7 days, and he asked for details unprompted (mildly diagnostic), something like **35–45%**, not 92%.

**Emotional read.** He wasn't lying. "Pakka karwa lenge" in that conversation was a politeness move — ending the call warmly without committing, and avoiding the embarrassment of saying "mere paas abhi paisa nahi hai" to a younger man he'd just met. He was protecting face, not making a promise. The cost of reading it as 92%: you stopped working other leads for a week and built the delivery schedule around money that was never coming.

### Case S3-B — The SBI Life prospect you underrated
**Situation.** A known family contact, warm lead. He asks three detailed questions about the maturity benefit and one about what happens if he stops paying. Then: *"Soch ke batata hoon."* You log 30%.

He buys in eleven days.

**What went wrong — and it isn't "be more optimistic."** Underconfidence at the low end is as much a calibration error as overconfidence at the top. The diagnostic fact you underweighted: **he asked what happens if he stops paying.** Nobody asks about lapse terms on a product they aren't picturing themselves owning. That's a buying question wearing a doubting tone.

**The band check.** Pull your 30-band. If your 30%s come true 55% of the time, you are systematically underrating warm leads — probably because you're correcting hard for the fear of mis-selling. That correction is honourable and it is still a measurement error.

**Emotional read.** He was not sceptical of the product. He was managing the awkwardness of buying a financial product from a 20-year-old he's known since you were a child — needing to be seen doing due diligence before saying yes. He was protecting his own judgement in his own eyes. The cost of the misread: you didn't follow up for nine days, and he had to come back to you, which meant the sale happened on his schedule and his terms.

## 9. Mastery test
- 30 items ≥80%
- **≥40 resolved reps**, Brier ≤0.18
- No band off its midpoint by >12 points (bands with n<8 excluded)
- One written post-mortem on your worst high-confidence miss

## 10. Failure modes and counter-evidence

| Failure | Looks like | Fix |
|---|---|---|
| Hedging to game the score | Everything is 55–65% | Track resolution, not just calibration. A flat 60% everywhere is a bad forecaster with a good-looking Brier |
| Easy-rep farming | Reps about whether it will rain, not about whether the deal closes | Tag each rep with stakes (low/med/high). Mastery requires ≥15 high-stakes reps |
| Resolving your own predictions generously | "Can't tell" used as an escape hatch for near-misses | Can't-tell rate >25% fails the subject. Write resolvable inferences |
| Numbers in conversation | Saying "62%" to a farmer | Numbers in the log, plain language in the room |

**Counter-evidence.** Calibration training generalises less than enthusiasts claim. The ACE tournament trained people on geopolitical questions with clean resolution criteria and defined deadlines. Your reps are about people you know, resolved by your own judgement, with you as both forecaster and judge. That is a weaker setup in every dimension that matters. Mitigation: write the resolution condition *before* the outcome is known, never after, and prefer reps with an external fact as the resolver (money moved / didn't, he called / didn't).
