# Case study authoring rules

Cases are where transfer happens and where generated content rots fastest. Tighter rules than MCQs, and a mandatory human pass.

---

## Required structure — 7 parts, in order

| Part | Content | Length |
|---|---|---|
| 1 | **Situation** — real setting, real roles, concrete detail | 60–120 words |
| 2 | **Hinglish dialogue** — what was actually said | 1–4 lines |
| 3 | **The log you wrote** — including the error, stated plainly | 1–2 lines |
| 4 | **What the observations should have been** — 3 numbered, no adjectives | 3 lines |
| 5 | **The analysis** — the concept applied, naming it | 80–150 words |
| 6 | **What to have done** — a concrete alternative move, in Hinglish where it's speech | 40–80 words |
| 7 | **Emotional read** — see below. **Mandatory.** | 60–120 words |

---

## The emotional read — three required elements

A case without all three is rejected at review. This is the part that makes the case teach something an MCQ can't.

| Element | Question it answers | Failure mode |
|---|---|---|
| **What they were actually feeling** | Not "he was annoyed" — what was the specific feeling, in context | Generic emotion labels |
| **What they were protecting** | Standing, face, family position, their own self-image, a relationship, a routine | Jumping straight to the business motive |
| **What the misread cost** | A concrete consequence: a lost deal, three wasted weeks, four follow-ups that made it worse, a relationship moved backwards | "It would have gone better" — vague, unfalsifiable |

The third element is the one that gets skipped. It is the one that makes you remember the case.

---

## Setting whitelist

| Category | Allowed |
|---|---|
| Places | Balod, Bemetara, Durg, Raipur, Parsuli, Bhagmara/Baghmara Road, local villages, the bypass road |
| Roles | Roofing contractor, agri-spray customer, farmer, SBI Life prospect, courier/franchise owner, local shopkeeper, drone helper, panchayat member, college classmate, family member, dealer |
| Situations | Field visit, cold call, demo call, panchayat meeting, shop counter, family conversation, site visit, group meeting |

**Banned:** "a manager at a tech company", "a startup founder in Bangalore", "your colleague Sarah", anything that could appear in a generic MBA case. If the case would work unchanged in any country, it's wrong.

---

## Dialogue rules

- Hindi in Latin script. Surrounding explanation in English.
- Write how people actually speak, not textbook Hindi: *"bhai rate thoda zyada lag raha hai"*, not *"mitra, mulya adhik prateet ho raha hai"*.
- Mixed English words where real speakers use them — *rate*, *advance*, *demo*, *coverage*, *setup*, *monthly*.
- Honorifics matter and carry status information: *sir*, *bhai*, *beta*, *ji*. They are usually the most diagnostic words in the exchange.

---

## Difficulty ladder for cases

| Level | What makes it hard | n per module |
|---|---|---|
| 1 | One concept, one person, the error is visible | 4 |
| 2 | Two people with different interests | 4 |
| 3 | The obvious read is wrong and the right read is uncomfortable | 4 |
| 4 | Two of your own principles conflict | 4 |
| 5 | **You** are the party with the compromised incentive | 4 |

Level 5 cases are the ones that change behaviour. S8-A (the SBI Life commission) is one. Write at least two per subject where you are the problem.

---

## Generation prompt (agent)

```
Write {n} case studies for {subject}/{module}, difficulty level {level}.

STRUCTURE: exactly the 7 parts, in order, labelled.

NON-NEGOTIABLE
- Setting from the whitelist. Chhattisgarh only.
- Dialogue in Hinglish, spoken register.
- Part 7 must contain all three elements: feeling, what they were
  protecting, and a CONCRETE cost of the misread.
- The concept being taught must be named in Part 5 with its source.
- No invented statistics anywhere.
- Part 3 must contain a realistic WRONG log — the error has to be one a
  competent person actually makes, not a strawman.

FLAG FOR HUMAN REVIEW (set needs_review: true) if:
- You invented any detail about how a specific trade or community behaves
- The emotional read is a guess about a culture you are modelling rather
  than describing
- You are unsure the scenario is realistic for rural Chhattisgarh
```

---

## The mandatory human pass

**Generated cases do not enter the bank without you reading Part 7.**

Why this one part: an MCQ with a weak distractor is annoying. A case with a **plausible but wrong emotional read** teaches you a false model of your own customers, and you will act on it in a real field in Balod. That is a worse outcome than having no case at all.

Review checklist per case:

- [ ] Would a real person in that role actually say that line?
- [ ] Is the thing they're protecting something you've *seen*, or something that sounds right?
- [ ] Is the cost concrete and specific?
- [ ] Is the wrong log in Part 3 an error you'd actually make?
- [ ] Does Part 5 name a source?

Any unchecked box → reject or rewrite. Do not "mostly approve."

---

## Scheduling cases — the honest caveat

Cases are scheduled on a **fixed ladder: 7 / 21 / 60 days**, not by FSRS.

FSRS and SM-2 were developed and validated for recall of discrete items with a binary graded outcome. A case study has a graded rubric score, a long free-text answer, and no clean "remembered / forgot" signal. Running a memory-model scheduler over it would produce confident intervals from a model that doesn't fit the data.

The fixed ladder is a **convention, not a result**. It is documented as such in `05-TECH/03-adaptive-engine.md` so that future-you doesn't mistake it for science.
