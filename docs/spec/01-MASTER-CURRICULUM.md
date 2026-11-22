# Master curriculum — the standard rules

This file is the spec for building *any* subject in MINDOS. Follow it and the subjects stay consistent, the engine stays simple, and you never ship a module with thin content.

---

## 1. The unit hierarchy

```
SUBJECT  (S1…S9)
└── MODULE  (5–9 per subject)
    ├── CONCEPT CARD  (1 per module, the Learn-mode content)
    ├── MCQ ITEMS     (30 per module)
    ├── CASE STUDIES  (8–20 per module)
    └── FIELD REP     (1 per module — the real-world application)
```

Rule: **a module without a field rep is not a module.** Knowledge that never leaves the app is decorative.

---

## 2. Every subject file must contain these 10 sections, in this order

| # | Section | Why |
|---|---|---|
| 1 | **Claim** — one sentence: what this subject actually trains | Stops scope creep |
| 2 | **Evidence grade + why** | You see the quality of what you're absorbing |
| 3 | **Terminal objective** — observable, testable, dated | "Understand X" is not an objective. "Name the real decision-maker in 8/10 rooms within 10 min" is |
| 4 | **Enabling objectives** (5–9) → these become the modules | |
| 5 | **Concept cards** — mechanism, source, real-life use | Learn mode |
| 6 | **Drill types** — what the MCQs actually test | Feeds item authoring |
| 7 | **Field rep** — the daily real-world action | The point |
| 8 | **Worked case studies** (≥2, in your actual world) | Transfer |
| 9 | **Mastery test + pass bar** | Exit criteria |
| 10 | **Failure modes + counter-evidence** | Stops the subject becoming dogma |

---

## 3. Terminal objective format

`[Verb] [object] [condition] [standard] [by when]`

| Bad | Good |
|---|---|
| "Get better at reading people" | "In 10 live meetings, name the real decision-maker before leaving; verified right ≥7/10, by week 12" |
| "Learn memory palace" | "Encode and recall 40 roofing prospects (name, firm, pincode, last objection) at ≥90% after 48h, by week 8" |
| "Improve calibration" | "Brier score ≤0.18 across ≥40 resolved predictions, by week 16" |

If you can't write the verification condition, the objective is fake.

---

## 4. Concept card schema (hard requirement)

```yaml
id: S3-M2-C1
title: "Confidence is a number, not a feeling"
mechanism: >
  2–3 sentences. HOW it works, not that it works.
source:
  author: "Philip E. Tetlock & Dan Gardner"
  work: "Superforecasting: The Art and Science of Prediction"
  year: 2015
  note: "IARPA ACE tournament, 2011–2015"
evidence_grade: A
real_use: >
  One sentence, in YOUR world. "Before quoting a drone-spray rate,
  write the % chance he books. Check in 7 days."
counter: >
  Required field. What this gets wrong, or where it doesn't apply.
```

**`counter` is not optional.** A card without a counter-claim ships you dogma. This is the structural version of stress-testing.

---

## 5. Content rules (enforced on every item, every card, every case)

| Rule | Enforcement |
|---|---|
| **Hard fact gate** — every claim names a real author + work + year | Author's checklist; CI lint on frontmatter |
| Numbers that aren't measured get `[illustrative]` inline | Lint: bare `%` or `x%` in a card body without a `source` or `[illustrative]` tag → build fails |
| Every case set in Balod / Bemetara / Durg / Raipur — roofing contractors, agri-spray customers, farmers, SBI Life prospects, courier owners, panchayat meetings, college, family, shopkeepers | Review pass. No "a manager at a tech company" |
| All spoken dialogue in **Hinglish** (Hindi in Latin script). Surrounding explanation in English | e.g. `"sir ek minute — aap keh rahe the ki rate thoda zyada lag raha hai"` |
| Every case ends with the **emotional read**: what he was actually feeling, what he was protecting, what it cost you when you misread it | Required `emotional_read` field |
| Tone: dense, plain, short sentences. No motivational filler | Strip any sentence that would survive unchanged in a LinkedIn post |

---

## 6. Difficulty assignment at authoring time

You seed `difficulty_b` manually; the engine refines it from your actual answers (see `05-TECH/03-adaptive-engine.md`).

| Band | `b` seed | What makes an item this hard |
|---|---|---|
| Recognition | −2.0 | Name the concept, the source, the definition |
| Discrimination | −1.0 | Two plausible options, one subtly wrong |
| Application | 0.0 | Short scenario, pick the right move |
| Diagnosis | +1.0 | Scenario where the obvious answer is a trap |
| Adversarial | +2.0 | Scenario where two correct-sounding principles conflict and you must pick which dominates |

Target mix per module: 6 / 8 / 8 / 5 / 3 = 30 items.

---

## 7. Module sequencing rule

Within a subject, order modules so that **each module's field rep is performable using only prior modules**. If M5's field rep needs M7's concept, the order is wrong.

Across subjects, run **interleaved, not blocked**. A session pulls from several subjects.
Source: Rohrer & Taylor, *Applied Cognitive Psychology* 21(9):1209–1224 (2007) — interleaved practice hurt during training and helped on delayed tests. Expect the drills to *feel worse* than blocked study. That feeling is the mechanism, not a bug. Bjork & Bjork call this a **desirable difficulty** (in *Psychology and the Real World*, Worth, 2011).

---

## 8. Course construction workflow (the repeatable recipe)

| Step | Output | Who does it |
|---|---|---|
| 1 | Write the Claim + evidence grade | You |
| 2 | Write terminal objective with verification condition | You |
| 3 | Break into 5–9 enabling objectives | You |
| 4 | For each: write the concept card **with source and counter first**, body second | Agent, you review |
| 5 | Generate 30 MCQs against the 6/8/8/5/3 band mix | Agent (prompt in `04-TESTING/02`) |
| 6 | Generate 8–20 cases, each in your world, each with `emotional_read` | Agent, you review hard — this is where slop enters |
| 7 | Write the field rep + mastery test | You |
| 8 | Lint: sources present, no unsourced numbers, no generic settings | Script |
| 9 | Seed `difficulty_b`, import to bank | Script |

**Step 6 is the one that must never be fully automated.** A generated case study set in your world but with an invented emotional read teaches you a false model of your own customers.

---

## 9. Stress-test of this curriculum design

| Assumption | Counter | What I did about it |
|---|---|---|
| "MCQs train judgement" | They train recognition. Judgement is trained by reps with real feedback. | MCQs capped at 10 min/day. Field rep and case study carry the weight |
| "Spaced repetition works for reasoning, not just facts" | FSRS and SM-2 were built and validated for *recall* of discrete items. Scheduling a case study the same way is an extrapolation with no evidence behind it | Two schedulers: FSRS for recall items, a plain fixed ladder (7/21/60d) for cases. Documented as unvalidated in `05-TECH/03` |
| "85% success rate is optimal" | Wilson et al. (*Nat Commun* 10:4646, 2019) derived it for stochastic-gradient-descent learners on **binary classification**. Wilson explicitly declined to extend it to school grades. Applying it to your MCQ practice is an analogy, not a result | Target band is a tunable constant, default 0.85, logged so you can A/B it on your own data |
| "Self-study builds leadership" | Lacerenza et al. 2017 found self-administered leadership training much weaker than instructor-led | S7 requires a human feedback loop — one named person who reviews your reps monthly. Without it, S7 is downgraded to C |
| "More modules = more capability" | Classic founder failure: breadth as procrastination | Hard rule: no new subject unlocks until the prior one's mastery test passes |
