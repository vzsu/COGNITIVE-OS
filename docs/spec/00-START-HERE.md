# MINDOS — read this first

A daily operating system for judgement, memory and command. 30–45 min/day.
Built to run on your existing DRILLDECK engine as an additive module.

---

## What this does and does not claim

| Claim | Verdict | Source |
|---|---|---|
| "Brain training raises general intelligence" | **False.** Do not build on it. | Owen et al., *Nature* 460:775–778 (2010), n=11,430 — gains stayed task-specific. Melby-Lervåg & Hulme, *Developmental Psychology* 49(2) (2013) meta-analysis — working-memory training shows no far transfer |
| "Memory palace lets you remember anything instantly" | **Half false.** Retrieval gets fast. *Encoding stays slow* and only works on material you deliberately encode. | Ericsson, Chase & Faloon, *Science* 208:1181–1182 (1980): subject SF took digit span from 7 → 79 over 230+ hrs of practice, but his span for **letters stayed ~6**. Zero transfer |
| "Method of loci is trainable by normal people in weeks" | **True.** | Dresler et al., *Neuron* 93(5):1227–1235 (2017): 51 mnemonics-naïve adults, 6-week method-of-loci training; gains held at 4-month follow-up. Working-memory-training and no-training control groups showed no gain |
| "Leadership can be trained" | **True, with a sting.** | Lacerenza, Reyes, Marlow, Joseph & Salas, *J. Applied Psychology* 102(12):1686–1718 (2017). 335 samples, 26,573 trainees. δ = .63 reactions, .73 learning, .82 transfer, .72 results. **But: self-administered training was substantially less effective than instructor-led.** A solo app is fighting this finding — see S7 for the workaround |
| "Reading micro-expressions tells you who's lying" | **False.** | Bond & DePaulo, *Personality and Social Psychology Review* 10(3):214–234 (2006): mean lie-detection accuracy across 206 studies ≈ 54%, barely above coin-flip |
| "You can think your way to a sharper mind" | **Partly.** What is trainable: calibration, structured analysis, encoding skill, and how long you can hold one problem. | Tetlock & Gardner, *Superforecasting* (2015); IARPA ACE tournament 2011–2015 |

**The honest summary:** this does not raise IQ. It raises the *yield per unit of attention* — how accurate your inferences are, how much you retain, how long you hold a hard problem, how people respond to you. That's the whole product. Anything claiming more is selling you something.

---

## The nine subjects

| ID | Subject | Trains | Evidence grade |
|---|---|---|---|
| S1 | Observation & inference | Separating data from judgement; Nyaya anumana | B |
| S2 | Memory palace | Loci, Major, PAO, names/faces, speech-without-notes | A |
| S3 | Calibration & forecasting | Confidence as a number; Brier scoring | A |
| S4 | Structured analysis (ACH) | Hypothesis sets, diagnostic evidence, assumption checks | C |
| S5 | Reading people & rooms | Status, decision-makers, what body language actually says | B/D mixed |
| S6 | Questions, silence, elicitation defence | Calibrated questions; spotting elicitation used on you | C |
| S7 | Leadership & command | Intent, psychological safety, decision under pressure | A/C mixed |
| S8 | Incentives & self-interest | Reading what people actually want; Munger/Smith/Kerr | B |
| S9 | Non-reaction under pressure | Sakshi bhava; reappraisal over suppression | A/C mixed |

Evidence grades are defined in `06-SOURCES/02-evidence-strength.md`. **Grade is printed on every concept card in the app.** You should always know whether you're learning a replicated finding or a professional's useful folklore.

---

## File map

```
00-START-HERE.md            ← you are here
01-MASTER-CURRICULUM.md     how the whole thing is constructed (the "standard rules")
02-DAILY-OS/                what you actually do each day
03-SUBJECTS/                S1–S9, each a full syllabus with cases
04-TESTING/                 how to write items and how to test you
05-TECH/                    architecture → UI → engine → build order
06-SOURCES/                 bibliography + evidence grading
```

---

## Minimum viable start (do this before building anything)

You do not need the app to start. Day 1, on paper:

1. Pick one real person you'll see tomorrow — a farmer, a roofing prospect, Dhiraj, anyone.
2. Write 3 things you **saw or heard**. No adjectives.
3. Write 1 inference, one sentence.
4. Write a confidence number, 50–99%.
5. Write a date you'll know if you were right.

That's the whole instrument. The app is a logging and scoring convenience around those five lines. **Build the app only after 14 days of paper reps** — otherwise you'll build a tool for a habit you don't have, which is the failure mode of every previous study-app you've shipped.

---

## The three laws of this system

1. **Never miss twice.** Missing one day does not reset anything. Missing two consecutive days does. (Yoga Sutra 1.14 — *dīrghakāla, nairantarya, satkāra*: long duration, without interruption, with earnestness. The modern restatement is James Clear's; the principle is older.)
2. **No score before n=10.** Any calibration or accuracy number computed on fewer than 10 resolved items is noise displayed as signal.
3. **If you can't source it, cut it.** Every concept card names a real author, work and year, or it does not ship.
