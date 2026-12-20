# AVENQARA — Learning IP Studio Charter, Learning Framework & Curriculum Architecture

**Document ID:** AVQ-DOC-LIS-01 · **Version:** 1.0 · **Status:** Canonical (extends `AVENQARA-LEARNING-IP-STUDIO-OPERATING-SYSTEM.md`) · **Owner:** Learning IP Studio · **Last reviewed:** 2026-12-20  
**Purpose:** Define the studio's mandate, the learning framework architecture, design principles, curriculum/program/lesson architecture and learning-objective standard.  
**Scope:** Learning design only. Production SOPs in `03-LIS-02`; QA/validation in `03-LIS-03`.  
**Related:** `AVENQARA-LEARNING-FRAMEWORK-v0.1.md` (AVQ-LRN-001), `02-IP-02`, `09-learning-science-and-curriculum-framework.md`  
**Review frequency:** Quarterly (or on framework version change) · **Change history:** 1.0 — 2026-12-20 initial issue.

## 1. Studio charter

**Mission:** Create original, reusable, rights-clear, human-reviewed learning assets that help adults start, restart and sustain Quran memorization.

**Boundary (hard):**
- AVENQARA does not own Quran text, does not issue religious rulings, does not replace qualified teachers.
- Original AVENQARA work = learning design expression (framework, session structure, planning logic, worksheets, review structures, instruments, UX copy).
- Authoritative religious source material is separate: it has its own source, rights and qualified-review record.
- No AI generation of Quran text, translation, tafsir, tajwid ruling or religious verdict.

**Current state (2026-12-20):** Studio is a *designed* capability. One framework draft exists (AVQ-LRN-001 v0.1, not validated, not educator-reviewed). No production run is recorded → see `CANONICAL-STATUS.md`.

## 2. Learning framework architecture

| Layer | Element | Description | Status |
|---|---|---|---|
| F1 | Design intent | who it is for, what change it aims at | draft in AVQ-LRN-001 |
| F2 | Design principles (P1–P8) | pace, small sessions, practice & recall, planned review, feedback, continuity, trust, evidence-led iteration | draft |
| F3 | Learner journey | orientation → baseline → small sessions → review → reflection → restart | draft |
| F4 | Session design template | (see §5) | draft |
| F5 | Planning logic (conceptual) | inputs: goal, available days, session length; rules: deterministic, editable, no shame | draft — app interval ladder is a *product heuristic*, not validated guidance |
| F6 | Progress model | habit vs evidence of retention — never "mastery" without assessment | draft |
| F7 | Originality boundary | what is claimed as original expression; what is common practice | draft |
| F8 | Validation requirements | educator review, learning-science review, learner test | not started |

## 3. Learning design principles (normative for all assets)

1. Learner-set pace — realistic and editable.
2. Small, clear sessions — one objective per session.
3. Active recall before re-reading.
4. Planned review — spaced, explainable, user-controllable.
5. Feedback that corrects without shaming.
6. Sustainable continuity — lapse is normal; restart path exists.
7. Trust before engagement — source transparency, no exaggeration.
8. Evidence-led iteration — versioned changes with stated reason.

## 4. Curriculum, program and lesson architecture

```
Curriculum (domain: Quran memorization learning)
  └─ Program (a bounded journey for a defined learner + outcome, e.g. "Restart in 4 weeks")
       └─ Module (theme / skill cluster)
            └─ Lesson (one observable objective, one session)
                 └─ Activity (recall, practice, review, reflection)
```

| Level | Must define | May not |
|---|---|---|
| Curriculum | scope, sequence principles, prerequisites, what is out of scope | embed unverified scripture |
| Program | target learner, outcome promise (honest), duration, session count, completion rule | promise retention without evidence |
| Module | theme, objective set, order | skip source traceability |
| Lesson | objective, materials, steps, estimated effort, review link, accessibility notes | exceed one objective |
| Activity | instruction, time, materials, completion signal | demand sensitive data |

## 5. Session design template (standard fields)

Learner; prerequisite; objective (observable); estimated effort (minutes); materials (asset IDs/versions); warm-start (optional); practice step(s); recall step(s); feedback/correction; review link (what to bring back and when — product heuristic, labelled as such); reflection prompt; accessibility notes; source notes; reviewer.

## 6. Learning objective standard

- Written as: "After this session the learner can <observable action> …"
- Measurable by the learner (self-check) or by a reviewer; no vague verbs ("understand").
- One primary objective per lesson; secondary outcomes listed separately as optional.
- Linked to the framework version it was designed against.

## 7. Curriculum placement rule for Quran content

Until a verified source + license + qualified reviewer exist, curriculum slots stay `placeholder` and cannot be published (unchanged tech guard in `src/server/routes/admin.ts`). The studio may specify *structure* but may not author scripture-dependent content that lacks a review path.

## 8. Change control

Change to framework structure (F1–F8) → Learning Framework Change Request (TPL-10) + new framework version (major/minor) + re-check dependent assets (`DOCUMENT-DEPENDENCY-MAP.md` §3).
