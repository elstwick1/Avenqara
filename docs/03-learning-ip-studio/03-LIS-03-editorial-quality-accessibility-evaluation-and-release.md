# AVENQARA — Editorial Quality, Accessibility, Learning Evaluation, Versioning & Release Checklist

**Document ID:** AVQ-DOC-LIS-03 · **Version:** 1.0 · **Status:** Canonical · **Owner:** Learning IP Studio / Trust & Quality · **Last reviewed:** 2026-12-20  
**Purpose:** Define the quality bar a learning asset must clear before release, how its accessibility is assessed, how learning value is evaluated (without overclaiming), and the release checklist.  
**Scope:** Learning assets (CNT, LSN, LRN). Software quality is in `11-AT-*`.  
**Related:** `03-LIS-01`, `03-LIS-02`, `12-TQ-01`, `13-PM-01`, `TPL-09`, `TPL-18`  
**Review frequency:** Annual · **Change history:** 1.0 — 2026-12-20 initial issue.

## 1. Editorial quality rubric (pass / revise / n/a with evidence)

| # | Criterion | Evidence |
|---|---|---|
| Q1 | Objective is observable and matches the approved brief | objective statement |
| Q2 | Content serves the stated learner job; no scope drift | brief vs draft diff |
| Q3 | Sequence and cognitive load are appropriate | outline/step count |
| Q4 | Every material claim has a source or is labelled as guidance/hypothesis | inline source notes |
| Q5 | Language is respectful, plain and non-shaming | review notes |
| Q6 | Instructions are usable by a first-time learner | usability test or review |
| Q7 | Accessibility considered (format, contrast, reading level, mobile/print, RTL note if relevant) | accessibility note |
| Q8 | Rights/attribution present; no unverified third-party material | rights checklist |
| Q9 | Required specialist review complete (if applicable) | review record |
| Q10 | Limitations are stated honestly; claims stay within claims register | claims check |

## 2. Accessibility standard (learning assets)

Applies to every released asset:

- **Format:** available in a form a learner can use on a small screen and in print (as relevant).
- **Language:** clear, plain; technical terms explained once.
- **Structure:** headings, short steps, numbered instructions; text alternative for any image/diagram.
- **Contrast & legibility:** meets WCAG 2.1 AA contrast for digital; minimum 12pt body for print equivalents.
- **Keyboard/screen-reader:** digital assets (HTML/PDF with tags) navigable without a mouse where possible.
- **No time pressure:** no countdown mechanics; the learner controls pace.
- **Arabic/RTL:** when Arabic is present, direction and font size are checked separately; untranslated Arabic never stands alone without an accessible explanation (subject to religious review).
- **Sensory:** no reliance on colour alone to convey meaning; no overwhelming motion.

A pass/fail record goes in the release checklist (`TPL-18`).

## 3. Learning evaluation framework (honest, low-cost)

| Level | Question | Method | Cost | Evidence |
|---|---|---|---|---|
| E1 — Reaction | Is it usable and respectful? | short survey (1–3 questions) | Rp0 | aggregate notes |
| E2 — Learning behaviour | Do learners complete the session / return to review? | event log (existing app) or manual diary with consent | Rp0 | counts by cohort |
| E3 — Learning outcome | Did the learner improve on the defined task? | pre/post self-check or teacher assessment | low | recorded, consented |
| E4 — Retention over time | Does the ability persist? | follow-up at set interval | higher | requires careful design |

**Rules:**
- E1/E2 alone may not be described as "learning efficacy".
- Any efficacy claim requires E3/E4 plus independent learning-science review.
- Participation is voluntary, adult, consented, can be withdrawn; no minors in initial research.
- Report sample size, method, limitations and counter-evidence.
- Self-report ≠ measurement; completion ≠ mastery.

## 4. Content versioning policy (learning assets)

- **Patch:** typo, formatting, broken link — no re-review needed beyond editorial check; log it.
- **Minor:** content correction or added exercise — editorial re-check; qualified re-review if religious content changed.
- **Major:** objective/structure change — full review path and new version; dependent assets flagged.
- Prior released versions retained; a "current" pointer is recorded.
- Corrections triggered by a learner report follow `10-VO-02` SOP-14.

## 5. Learning Asset Release Checklist (TPL-18 — summary)

1. [ ] Asset ID, version, owner set; brief approved.
2. [ ] Sources recorded with locators; provenance record complete.
3. [ ] Rights checklist passed (or internal-origin claimed with contributor record).
4. [ ] Editorial review form complete with decision.
5. [ ] Qualified religious review record (if applicable) on the exact version.
6. [ ] Learning-science review (if efficacy claim).
7. [ ] Accessibility check passed.
8. [ ] Claims checked against claims register.
9. [ ] Learner test done where required (record attached).
10. [ ] Release channel(s) named; next-review date set.
11. [ ] Owner approval recorded (gate record if tied to a stage gate).
12. [ ] Register row updated: state `RELEASE APPROVED`.

**A checklist with any unchecked required item = not released.**

## 6. Learning IP Studio Scorecard (definitions in `13-PM-01`)

| Metric | Definition |
|---|---|
| Assets created per quarter | new asset IDs at CREATED or beyond |
| Review coverage | assets with required reviews / assets requiring review |
| Time from SPECIFIED to RELEASED (median) | working days |
| Learner tests run | count of E2/E3 tests executed |
| Corrections per released asset | count of correction records |
| Assets retired | count, with reason |

Baselines recorded first; targets set only afterwards.

## 7. Change control

Rubric, accessibility standard or evaluation levels change → decision memo + version update of this doc; re-check `TPL-09` and `TPL-18` fields.
