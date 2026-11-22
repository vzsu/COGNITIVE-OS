# Item authoring rules

How to write MCQs that teach instead of pad. Also: the generation prompt for your agent, and the lint that catches what the prompt misses.

---

## Hard rules

| # | Rule |
|---|---|
| 1 | Every item links to exactly one concept card. Orphan items are deleted at import |
| 2 | 4 options. Exactly one defensibly correct |
| 3 | **Every distractor is a real misconception**, not filler. If you can't say what wrong belief produces it, rewrite it |
| 4 | No "all of the above" / "none of the above" |
| 5 | Option lengths within ±25% of each other — the longest option is the giveaway in badly-written banks |
| 6 | No negatives in the stem ("Which is NOT...") except in the Discrimination band, max 2 per module |
| 7 | Explanation carries the source. Author + work + year. No exceptions |
| 8 | Stems ≤40 words except Application/Diagnosis/Adversarial, which may run to 120 |
| 9 | Scenario items use real settings: Balod, Bemetara, Durg, Raipur. Real roles. Hinglish dialogue |
| 10 | No unsourced numbers. Illustrative figures tagged `[illustrative]` inline |

---

## Item schema

```yaml
id: S1-M3-023
subject: S1
module: M3
conceptCard: S1-C3
band: diagnosis          # recognition|discrimination|application|diagnosis|adversarial
difficulty_b: 1.0        # seeded; engine refines
variantGroup: S1-M3-vg07 # items that are paraphrases share this; share one cooldown
stem: >
  Bemetara ka ek contractor demo ke baad do hafte quiet hai. Aapne log kiya:
  "interested nahi hai." Is inference mein sabse badi dikkat kya hai?
options:
  - text: "Do hafta kam time hai"
    correct: false
    misconception: "Treats the time window as the flaw rather than the reasoning"
  - text: "'Interested nahi hai' ek judgement hai, observation nahi — evidence delete ho gaya"
    correct: true
  - text: "Confidence number nahi likha"
    correct: false
    misconception: "Real but secondary — correct answer must name the primary defect"
  - text: "Check-by date nahi hai"
    correct: false
    misconception: "Same — a true omission, not the main one"
explanation: >
  Compressing observations into a conclusion destroys the input. Heuer,
  Psychology of Intelligence Analysis (CIA CSI, 1999), Ch. 2.
tags: [observation, compression]
```

Note options 3 and 4: **true statements that are not the best answer.** These are the most useful distractors you can write, because they test discrimination rather than knowledge.

---

## Band mix per module — 30 items

| Band | n | `b` seed |
|---|---|---|
| Recognition | 6 | −2.0 |
| Discrimination | 8 | −1.0 |
| Application | 8 | 0.0 |
| Diagnosis | 5 | +1.0 |
| Adversarial | 3 | +2.0 |

---

## Generation prompt (for the Hermes agent)

```
You are writing MCQ items for a personal study app. Output YAML matching the schema below.

CONTEXT
Subject: {subject}  Module: {module}
Concept card (verbatim): {card}
Existing stems in this module (do not duplicate meaning): {existing_stems}

WRITE {n} items in band "{band}", difficulty_b {b_seed}.

HARD CONSTRAINTS
- Every claim traceable to the concept card's named source. No new sources invented.
- No statistic unless it is in the card. Illustrative numbers tagged [illustrative].
- Each distractor needs a `misconception` field naming the wrong belief it tests.
  A distractor you cannot justify this way is forbidden.
- Scenario items: Chhattisgarh only — Balod/Bemetara/Durg/Raipur. Roofing contractors,
  agri-spray customers, farmers, SBI Life prospects, courier owners, panchayat
  meetings, college, family, shopkeepers. Never generic corporate settings.
- Dialogue in Hinglish (Hindi in Latin script). Explanation in English.
- Option lengths within 25% of each other.
- No "all/none of the above".
- Assign variantGroup to any items that paraphrase each other.

FORBIDDEN
- Trivia about the author's biography
- Items answerable by elimination on format alone
- Two items testing the identical discrimination with swapped wording
  (if you write them, give them the same variantGroup)
```

**Review every batch.** Generated items fail most often on rule 3 — plausible-looking distractors with no real misconception behind them. That failure is invisible until you're answering them and realise two options are obviously filler.

---

## Lint (run at import, build fails on error)

| Check | Severity |
|---|---|
| `conceptCard` resolves to an existing card | error |
| `explanation` contains a 4-digit year | error |
| Exactly one `correct: true` | error |
| Every `correct: false` has a non-empty `misconception` | error |
| Bare `\d+%` in stem/explanation without `[illustrative]` or a source in the same field | error |
| Option length ratio max/min ≤ 1.25 | warn |
| Stem word count within band limit | warn |
| Stem cosine similarity >0.85 to an existing stem in the subject | warn → forces `variantGroup` review |
| Module has the full 6/8/8/5/3 mix | error |
| Scenario item contains none of the allowed place/role keywords | warn |

---

## Keeping the bank ahead of consumption

Consumption at ~18 items/day with a 21-day cooldown means roughly **380 items** must be in circulation to never repeat. Nine subjects × 6 modules × 30 = 1,620 items at full build, which is comfortable — but it is not comfortable in week 1 with two modules built (60 items).

| Phase | Modules live | Bank | Status |
|---|---|---|---|
| Week 1–2 | 2 | 60 | `BANK_LOW` — cooldown auto-shortens to 7d, logged |
| Week 3–4 | 4 | 120 | Still low. Keep generating |
| Week 6+ | 8 | 240+ | Cooldown restores to 21d |
| Full | 54 | 1,620 | Comfortable |

Generate **ahead** of the schedule, in batches, on a day you aren't drilling. Running the generator the same evening you run out is how the bank quality collapses.
