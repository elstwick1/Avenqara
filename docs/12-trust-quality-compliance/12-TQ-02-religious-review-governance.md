# AVENQARA — Religious Review Governance

**Document ID:** AVQ-DOC-TQ-02 · **Version:** 1.0 · **Status:** Canonical · **Owner:** Trust & Quality · **Last reviewed:** 2026-12-20  
**Purpose:** Define what religious content is, who may review it, how review is recorded, and the absolute limits on AI and on the venture.  
**Scope:** Any content containing or referring to Quran, hadith, tafsir, tajwid, fiqh, scholarly opinion or religious practice.  
**Related:** `03-LIS-02` SOP LIS-03, `02-IP-03`, `12-TQ-01`, `16-REG-14` (qualified review records)  
**Review frequency:** Annual · **Change history:** 1.0 — 2026-12-20 initial issue.

## 1. What counts as religious content (trigger list)

Any asset that: quotes or references Quran text or verse numbers; gives translation; explains tafsir; gives tajwid rules; describes a religious practice (e.g. how to recite, when to review); cites hadith or scholarly opinion; gives a religious ruling/verdict; presents a "method" claimed to be religiously correct.

If in doubt → treat as religious content.

## 2. Who may review (qualification)

A reviewer must have documented, verifiable qualification in the relevant scope — e.g. formal Quran/hifz education, teaching qualification, ijazah or recognized institution — and must be independent of the author for the decision. The review record must state the qualification basis (without publishing private personal details beyond what the reviewer consents to).

**Not acceptable as reviewer:** the author alone; an unqualified volunteer; any AI model; any person whose competence does not cover the scope (e.g. a tajwid question reviewed by a general educator).

**If no qualified reviewer is available → the asset stays unpublished.** There is no substitute path.

## 3. Review record — minimum content (also `TPL-08`)

| Field | Notes |
|---|---|
| Review ID | `QR-NNN` |
| Asset ID + version (hash or exact file reference) | exact version only |
| Scope of review | which sections, which questions |
| Reviewer | name (with consent) or anonymised ID; qualification basis |
| Date | |
| Findings | errors, corrections required |
| Decision | approve / approve with corrections / reject |
| Conditions | e.g. "applies only to section 2" |
| Limitations | e.g. "did not review the learning method" |
| Re-review trigger | material change, source change |

## 4. Rules

1. **Exact-version review.** An approval expires if the asset changes materially. Corrections require confirmation on the corrected version.
2. **No approval without recorded judgment.** A reviewer's name in a field is not approval.
3. **Scope honesty.** Review covers accuracy; it does not imply endorsement of AVENQARA.
4. **No religious authority.** AVENQARA does not issue rulings, does not present itself as a scholar, does not replace a teacher; its content must direct learners to qualified teachers where the question goes beyond the reviewed scope.
5. **Sources.** Every religious statement names its source (edition/riwayah/locator) or is labelled as the author's explanation, reviewed by the reviewer.
6. **Conflict of interest** declared.
7. **Records retained** as in `10-VO-03` §3.
8. **Disputed content:** if two qualified opinions disagree → do not publish the disputed point; present the disagreement only if reviewed and sourced.

## 5. AI limits (absolute)

- AI may **not** generate, reconstruct, translate, or complete Quran text; may not generate tafsir, tajwid rulings or religious verdicts; may not "check" recitation accuracy.
- AI may not be used as a reviewer or to produce review approval.
- AI may assist with non-religious study-planning (e.g. scheduling) only when enabled with explicit approval, deterministic output policy, user-facing limits and abuse testing.
- Current state: AI disabled (`AI_API_KEY` unset). `TD-09`/`D-020` open.

## 6. Pipeline integration

- Admin publish gate blocks placeholders and requires `educator_reviewed` where flagged (per report). **This filter checks fields, not truth** — the review record is the real control; the gate is a reminder.
- A review record must reference an existing asset version; the review queue is tracked in `16-REG-14`.

## 7. Current state (2026-12-20)

No qualified reviewer engaged; no review records exist; no religious content published; curriculum slots are placeholders. **Any religious content release is blocked (G3/G5).**

## 8. Review of this policy

Annual, or after any religious-content incident, or when a new content type is introduced.
