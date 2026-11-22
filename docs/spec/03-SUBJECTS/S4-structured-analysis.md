# S4 — Structured analysis (ACH and friends)

## 1. Claim
Trains you to lay out all plausible explanations at once and test evidence against every one of them, instead of building a case for the first explanation that occurred to you.

## 2. Evidence grade: **C**
Structured Analytic Techniques are professional doctrine, taught and used widely, with thin experimental validation that they improve accuracy. Heuer & Pherson themselves called for a body to systematically test SATs — which tells you it hadn't been done. Use these because they make reasoning *inspectable*, not because they are proven to make it correct.

**Primary sources.** Richards J. Heuer Jr., *Psychology of Intelligence Analysis*, CIA Center for the Study of Intelligence (1999), Ch. 8. US Government, *A Tradecraft Primer: Structured Analytic Techniques for Improving Intelligence Analysis* (March 2009) — public. Heuer & Pherson, *Structured Analytic Techniques for Intelligence Analysis*, CQ Press (1st ed. 2010; 3rd ed. 2021).

## 3. Terminal objective
Build and resolve 3 ACH matrices on live decisions of your own (a business choice, a prospect, a family matter), each with ≥4 hypotheses and ≥8 pieces of evidence scored for diagnosticity — by end of block 4.

## 4. Enabling objectives → modules

| M | Objective |
|---|---|
| M1 | Generate a *complete* hypothesis set, including the one you don't want |
| M2 | Score evidence as consistent / inconsistent / not applicable per hypothesis |
| M3 | Identify **diagnostic** evidence — the kind that separates hypotheses |
| M4 | Seek disconfirmation rather than accumulate support |
| M5 | Key Assumptions Check |
| M6 | Devil's Advocacy / "What If?" analysis |
| M7 | Indicators and signposts — pre-commit to what would change your mind |

## 5. Concept cards

### C1 — ACH works by elimination, not by support
**Mechanism.** List every hypothesis. List every piece of evidence. For each cell, ask: *if this hypothesis were true, how likely is this evidence?* Then reject hypotheses with the most **inconsistent** evidence. The surviving hypothesis is the least disproved, not the most supported. The inversion is the whole technique — ordinary reasoning piles up support for the favourite, and support is cheap because most evidence is consistent with several explanations.
**Source.** Heuer (1999), Ch. 8.
**Evidence grade.** C.
**Real use.** A prospect goes quiet. Hypotheses: busy / price / already signed a competitor / internal blocker / lost interest. Which evidence is inconsistent with which?
**Counter.** ACH has been directly tested and did not reliably beat unstructured analysis. See e.g. the experimental literature summarised in Chang, Berdini, Mandel & Tetlock, "Restructuring structured analytic techniques in intelligence", *Intelligence and National Security* 33(3):337–356 (2018), which argues SATs are under-validated and some may not help. **Hold this card at grade C and no higher.** Its real value is that it leaves an auditable trail of how you decided.

### C2 — Most evidence is not diagnostic
**Mechanism.** Evidence consistent with every hypothesis has zero value, however dramatic it is. The piece that matters is the one that is consistent with one hypothesis and inconsistent with the others. Most of the "evidence" in any argument is of the first kind, which is why arguments feel well-supported and settle nothing.
**Source.** Heuer (1999), Ch. 8 — diagnosticity is the central concept of the chapter.
**Evidence grade.** C.
**Real use.** "He didn't reply" is consistent with all five hypotheses above. Worthless. "He asked for a copy of the contract last week" is inconsistent with *lost interest* and with *already signed elsewhere*. That one sentence is worth more than ten impressions.
**Counter.** Diagnosticity judgements are themselves guesses. You are estimating P(evidence | hypothesis) from nothing but experience. Garbage in, structured garbage out.

### C3 — More information mostly raises confidence, not accuracy
**Mechanism.** Beyond a modest point, additional information makes analysts more certain without making them more correct. The extra data mostly confirms the picture already formed.
**Source.** Heuer (1999), Ch. 5 ("Do You Really Need More Information?"), drawing on experimental work including Oskamp's studies of clinical judgement.
**Evidence grade.** B.
**Real use.** Before another round of research on a decision, ask: which hypothesis would this new information *eliminate*? If none, you're buying confidence, not information.
**Counter.** In genuinely information-poor situations — a new market, a prospect you know nothing about — more information really does help. The finding applies past a threshold, not from zero.

### C4 — Key Assumptions Check
**Mechanism.** Write every assumption the analysis rests on. For each: how confident am I, what would have to be true, and what happens to the conclusion if it's false. The ones that are load-bearing *and* shaky are where the whole thing breaks.
**Source.** *A Tradecraft Primer* (2009), §2.
**Evidence grade.** C.
**Real use.** Your GPU-rental, drone-manufacturing and courier-franchise explorations each rest on 2–3 load-bearing assumptions about local demand. Name them and you'll usually find the venture turns on one number nobody has measured.
**Counter.** Easy to perform as ritual. The test of a real KAC: it should sometimes kill the plan. If yours never has, you're writing assumptions you already believe.

### C5 — Pre-commit to the signposts
**Mechanism.** Before the outcome, write down what observable events would indicate each hypothesis is becoming true. Pre-commitment defeats hindsight rationalisation, because the criteria were fixed when you were still uncertain.
**Source.** *A Tradecraft Primer* (2009), "Indicators or Signposts of Change".
**Evidence grade.** C for the technique; the hindsight bias it defends against is grade A (Fischhoff, *JEP: Human Perception and Performance* 1(3):288–299, 1975).
**Real use.** Same mechanism as the Daily Rep's check-by date, scaled up to a business decision.
**Counter.** Signposts drift. You'll be tempted to revise them once events start moving. Version them with dates; never edit in place.

## 6. Drill types

| Band | Content |
|---|---|
| Recognition | The 8 ACH steps; what diagnosticity means; sources |
| Discrimination | Given 4 evidence items, pick the diagnostic one |
| Application | Given a filled matrix, pick which hypothesis survives |
| Diagnosis | A matrix with an incomplete hypothesis set — name the missing one |
| Adversarial | Diagnostic evidence points one way, volume of weak evidence the other |

## 7. Field rep
One ACH matrix per week on a live decision. 4+ hypotheses, 8+ evidence rows. Written, dated, not revised after the fact — superseded versions are kept.

## 8. Worked case study

### Case S4-A — The roofing prospect who went dark after the demo
**Situation.** Durg contractor. Took the demo call, said he liked it, asked for pricing in writing. Then three weeks of nothing. Two WhatsApps seen, no reply.

**Step 1 — complete hypothesis set (M1).** The discipline is to include the one you don't want:

| # | Hypothesis |
|---|---|
| H1 | Busy — monsoon season work, genuinely hasn't got to it |
| H2 | Price — the number landed badly and he doesn't want to say so |
| H3 | Signed with someone else |
| H4 | Internal blocker — partner or brother said no |
| H5 | **The demo didn't actually work well and he's being polite** |

H5 is the one you'd rather not list. That's why M1 exists.

**Step 2 — evidence, scored for diagnosticity (M2, M3).**

| Evidence | H1 busy | H2 price | H3 signed | H4 blocker | H5 demo bad | Diagnostic? |
|---|---|---|---|---|---|---|
| Two WhatsApps seen, no reply | C | C | C | C | C | **No — worthless** |
| Asked for pricing in writing | C | C | I | C | I | Yes |
| Went quiet *immediately after* the written price | I | **C** | C | C | I | **Strongly yes** |
| His FB ads still running | C | C | I | C | C | Mildly |
| On the demo, asked the agent 3 off-script questions | C | C | C | C | **C** | Yes — check the transcript |
| No "sorry, busy" message at all | I | C | C | C | C | Yes |

C = consistent, I = inconsistent.

**Step 3 — read the matrix.** H1 collects two inconsistencies: the timing (quiet began the moment the price landed, not when work got busy) and the total silence (busy people usually send one line). H3 is inconsistent with the written-price request and with his ads still running.

H2 survives cleanest. **But H5 is only ruled out by one row — and that row is checkable.** Pull the demo transcript and see what the agent did with those three off-script questions. That is the single highest-value action available, and you would never have found it by thinking harder about why he's ignoring you.

**Step 4 — Key Assumptions Check (M5).** The analysis assumes he saw the written price. Did he? Was it a PDF that didn't open on his phone? That assumption is load-bearing and untested, and it takes one message to check.

**Step 5 — signpost (M7).** *If H2 (price): a message offering a smaller starter scope gets a reply within 72h. If H5 (demo bad): it doesn't.* Written down, dated, before sending.

**Emotional read.** H2 and H5 feel similar from outside and are completely different inside. Under H2 he is embarrassed — he liked it, can't justify the number to himself or his partner, and saying "mehnga hai" to an enthusiastic young founder feels like insulting him. He's protecting both of you from that moment. Under H5 he is protecting *you* from a different embarrassment: the product fumbled in front of him and he doesn't want to be the one to say it. **The cost of collapsing these two into "he ghosted me":** you sent four follow-ups that all assumed H2 and read as price-chasing. If it was H5, every one of those messages made it worse, because you kept selling a thing he'd already watched fail.

## 9. Mastery test
- 30 items ≥80%
- 3 real ACH matrices, each with ≥4 hypotheses, ≥8 evidence rows, diagnosticity marked, signposts pre-written and dated
- At least **one** matrix where the surviving hypothesis was not your initial favourite. If that never happens across three matrices, you are decorating a conclusion, not testing one

## 10. Failure modes and counter-evidence

| Failure | Looks like | Fix |
|---|---|---|
| Incomplete hypothesis set | The uncomfortable hypothesis is missing | Mandatory field: "the hypothesis I'd least like to be true is ___" |
| Diagnosticity inflation | Everything marked diagnostic | If >40% of rows are diagnostic, you're scoring wrong. Most evidence isn't |
| Post-hoc editing | Matrix revised after the outcome | Versioned, append-only, dated. Never edit in place |
| Ritual compliance | Three matrices, all confirming what you already did | See the mastery-test clause above |

**Counter-evidence, stated plainly.** SATs are the weakest-evidenced subject in MINDOS and are included anyway. Chang et al. (2018) make the direct case that structured techniques are under-tested and that some may not improve judgement. The defensible reason to run ACH is that it produces a written, dated, inspectable record of how you reached a conclusion — which lets S3's calibration machinery score your reasoning later. Keep the artefact. Don't believe the technique is doing more than that until someone shows you it does.
