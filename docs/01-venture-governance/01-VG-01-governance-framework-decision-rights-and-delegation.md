# AVENQARA — Governance Framework, Decision Rights & Delegation

**Document ID:** AVQ-DOC-VG-01 · **Version:** 1.0 · **Status:** Canonical (extends `AVENQARA-VENTURE-GOVERNANCE-AND-DECISION-RIGHTS.md`) · **Owner:** Venture Office · **Last reviewed:** 2026-12-20  
**Purpose:** Operationalise the governance policy: who decides what, with which evidence, recorded where.  
**Scope:** All decisions at VENTURE / PRODUCT / APPLICATION / SHARED CAPABILITY level.  
**Related:** `AVENQARA-VENTURE-GOVERNANCE-AND-DECISION-RIGHTS.md`, `decision-register.md`, `TPL-01`, `16-REG-14`  
**Review frequency:** Quarterly · **Change history:** 1.0 — 2026-12-20 initial issue.

## 1. Governance bodies (functions, not headcount)

| Body | Who | Meets | Decides | Record |
|---|---|---|---|---|
| Venture Owner (single accountable authority) | Owner | as needed | all reserved approvals | `decision-register.md` |
| Monthly Operating Review | Owner + function leads (initially: owner) | monthly | continue/change/stop on active work | `TPL-31` |
| Quarterly Portfolio Review | Owner + review contributors | quarterly | portfolio invest/maintain/pause/retire | `TPL-32` §B |
| Qualified Review (religious content) | Qualified Quran educator/reviewer | per asset | accuracy within documented scope | `TPL-08` |
| Release Gate | Owner + required reviewers for the release type | per release | approve / hold / reject | `TPL-18`, `TPL-32` |
| Incident Response | Owner (or delegate) | event | contain, correct, notify, close | Incident report `TPL-26` |

A body may be one person except Qualified Review, which requires a genuine external/qualified person and cannot be self-certified or AI-simulated.

## 2. Decision classes and authority

| Class | Authority (A) | Consults | Record | Evidence minimum |
|---|---|---|---|---|
| Venture strategy, segment, business model | Owner | Research, Finance | Decision memo | Evidence ledger entries or explicit HYPOTHESIS label |
| Venture scope / policy change | Owner | affected function | Decision memo + policy update | Risk note |
| IP asset release / retirement | Owner | Rights steward | Asset review form + register update | Rights + review records |
| Learning framework change | Owner | Learning editor, reviewer | Framework change request | Version rationale, review |
| Religious accuracy approval | Qualified reviewer | — | Qualified review record | Exact version + scope + qualification |
| Product promise, price, release | Owner | Product, Finance | Product brief + gate record | Validation report |
| Application architecture / production change | Owner | Technical owner | ADR / change record | Tests, backup, rollback |
| Spend / contract / payment | Owner (explicit only) | Finance | Spend approval | Alternatives, cost, exit |
| Public claim / testimonial | Owner | Trust | Claims register | Evidence + consent |
| Partnership / vendor | Owner | Trust, Finance | Due diligence | Rights, privacy, cost |
| Incident closure | Owner | Technical / Trust | Incident record | Root cause, corrective action |

## 3. Delegation rules

1. Delegation is written, time-bound, and scoped (a decision class + amount/scope) in a `D-` entry.
2. Reserved approvals are **not delegable** except to a named alternate for a defined period with backup of credentials and records (`10-VO-03`).
3. Delegation does not transfer accountability: the Owner remains accountable to the venture.
4. Any unapproved action is treated as a governance incident and recorded.

## 4. Reserved approvals (cannot proceed without explicit Owner approval)

Paid services/APIs/credits/actors/domains/ads/contractors/subscriptions/publishing fees; activating payments or trials; entering payment details; production deploy, migration, schema/database/secret changes; DNS/domain change; account ownership change or migration; legal/commercial agreements; new sensitive data collection; child-directed features; partnerships; public release of religious content; any public claim of validation/clearance/certification.

## 5. Evidence standard for decisions

A decision record must state, per material claim, one of: FACT / OBSERVATION / HYPOTHESIS / ASSUMPTION / PROPOSAL / DECISION / UNVERIFIED / PENDING VALIDATION. A decision that rests on HYPOTHESIS must include the test that would change it and a review trigger.

## 6. Escalation & pause triggers

Pause the affected workflow immediately for: credible Quran/source error; rights complaint; privacy/security incident; misleading claim; learner-safety concern; unapproved spend. Contain → preserve evidence → assess impact → correct/notify → record → resume only after gate re-pass.

## 7. Conflicts of interest

Disclose any personal, financial or reputational interest in a decision. Where the Owner is also the reviewer (not permitted for religious content), an independent reviewer must be sought or the gate stays closed.

## 8. Governance effectiveness check (quarterly)

- Are decisions recorded with evidence labels? (sample 5)
- Were any reserved-approval breaches detected?
- Are reviewers qualified for the scope they approved?
- Are incidents closed with corrective actions?
- Is the register set consistent with `CANONICAL-STATUS.md`?

## 9. Change control of this document

Change via policy change process (`00-VF-04` §5). Any change to reserved approvals also requires updating `AVENQARA-VENTURE-GOVERNANCE-AND-DECISION-RIGHTS.md`, the template approval fields and `14-RS-02` gates.
