# AVENQARA — SOP Catalog (Venture Operations)

**Document ID:** AVQ-DOC-VO-02 · **Version:** 1.0 · **Status:** Canonical SOP catalog (extends `AVENQARA-VENTURE-OPERATING-CADENCE-AND-SOP-CATALOG.md`) · **Owner:** Finance & Operations · **Last reviewed:** 2026-12-20  
**Purpose:** One catalogue of every venture SOP, with purpose, trigger, owner, steps, evidence, controls, approvals, records and review frequency.  
**Scope:** Venture operations. Domain-specific SOPs live in their domain docs and are cross-referenced.  
**Related:** `10-VO-01`, `10-VO-03`, `TPL-*`, `16-REG-*`  
**Review frequency:** Semi-annual · **Change history:** 1.0 — 2026-12-20 initial issue.

## 0. SOP register (master list)

| SOP ID | Name | Canonical location |
|---|---|---|
| VO-01 | Weekly Execution | `10-VO-01` §2 |
| VO-02 | Monthly Operating Review | `10-VO-01` §3 |
| VO-03 | Quarterly Strategy & Portfolio Review | `10-VO-01` §4 |
| SOP-01 | Idea intake & triage | this doc §1 |
| SOP-02 | Project initiation | this doc §2 |
| SOP-03 | Work prioritization | this doc §3 |
| SOP-04 | Documentation | this doc §4 |
| SOP-05 | Internal knowledge management | this doc §5 |
| SOP-06 | Vendor evaluation | this doc §6 |
| SOP-07 | Partnership onboarding | this doc §7 |
| SOP-08 | Customer support | this doc §8 |
| SOP-09 | Complaint handling | this doc §9 |
| SOP-10 | Correction & takedown | this doc §10 |
| SOP-11 | Incident management | this doc §11 |
| SOP-12 | Records retention | `10-VO-03` §3 |
| SOP-13 | Access & credential governance | `10-VO-03` §4 |
| SOP-14 | Operational handover | `10-VO-03` §5 |
| LIS-01..04 | Learning asset creation / review / qualified review / framework change | `03-LIS-02` |
| RI-01..03 | Research / competitor scan / experiment | `04-RI-02` |
| PP-01..05 | Product brief / requirements / validation / release / retirement | `05-PP-02` |
| DA-01..03 | Content production / repurposing / channel experiment | `07-DA-02` |
| CM-01 | Commercial validation | `08-CM-02` §6 |
| FE-01 | Cash management | `09-FE-01` §3 |
| AT-01..05 | Application change, deployment, backup, incident, maintenance | `11-AT-*` |

**Rule:** every SOP has a record template. A SOP executed without a record is treated as not executed.

---

## SOP-01 — Idea Intake & Triage

| Element | Definition |
|---|---|
| Purpose | Admit only work that has a reason, an owner and a gate |
| Scope | Any new idea (venture, product, application, shared capability) |
| Trigger | A new opportunity, request or observation |
| Owner | Venture Office |
| Prerequisites | None |
| Steps | 1) Fill an opportunity brief (TPL-02) or strategic initiative brief (TPL-03). 2) Label layer, objective, evidence. 3) Triage at weekly review. 4) Accept into register (`16-REG-05`) or park with reason. 5) If priority changes → decision memo |
| Evidence | Brief with evidence label |
| Quality controls | WIP limit (≤1 primary priority, ≤1 experiment); no work without brief; duplicate check in registers |
| Exceptions | None |
| Approval | Owner (accept/park) |
| Records | `16-REG-05`, decision register if priority changes |
| Review frequency | Weekly |

## SOP-02 — Project Initiation

| Element | Definition |
|---|---|
| Purpose | Start a project with a clear scope, owner, gate and stop condition |
| Trigger | Brief accepted (SOP-01) |
| Owner | Project owner |
| Steps | 1) Confirm gate target (G0–G7). 2) Record deliverables and asset IDs anticipated. 3) Set budget (Rp0 or approved) and hour cap. 4) Define stop condition. 5) Record in portfolio list. 6) Notify at weekly review |
| Evidence | Project card fields in the brief + register row |
| Controls | No initiation while a critical blocker in the same path is unresolved |
| Approval | Owner |
| Records | `16-REG-05`, `TPL-32` when gated |
| Review frequency | Per project |

## SOP-03 — Work Prioritization

| Element | Definition |
|---|---|
| Purpose | Decide what work happens this week when capacity is limited |
| Trigger | Weekly execution review |
| Owner | Owner |
| Steps | 1) Rank by the scarcity rule (`01-VG-02` §4). 2) Pick ≤3 outcomes. 3) Confirm each outcome is tied to an asset, gate or evidence item |
| Evidence | Weekly report |
| Controls | No more than 3 outcomes; each must have a date and an evidence artefact |
| Approval | Owner |
| Records | `TPL-30` |
| Review frequency | Weekly |

## SOP-04 — Documentation

| Element | Definition |
|---|---|
| Purpose | Keep documentation canonical, versioned and connected |
| Trigger | Any change to a canonical document |
| Owner | Document owner |
| Steps | 1) Edit with required header fields. 2) Increment version; add change-history row. 3) Update `INDEX.md` if a new doc becomes canonical. 4) Run dependency check (`DOCUMENT-DEPENDENCY-MAP.md` §3). 5) Validate relative links |
| Evidence | Commit diff, change history |
| Controls | No silent edits to evidence records; supersede rather than overwrite |
| Approval | Document owner; Owner for canonical policy |
| Records | git history |
| Review frequency | Quarterly audit |

## SOP-05 — Internal Knowledge Management

| Element | Definition |
|---|---|
| Purpose | One searchable place for truth, registers and templates |
| Trigger | Ongoing |
| Owner | Venture Office |
| Steps | 1) All docs in `docs/` with the `INDEX.md` map. 2) Registers only in `16-registers-and-ledgers/`. 3) Templates only in `15-operational-templates/`. 4) No parallel personal copies as source of truth |
| Evidence | Repository structure |
| Controls | Monthly check for orphan docs (docs not linked from INDEX) |
| Approval | Owner |
| Records | — |
| Review frequency | Monthly |

## SOP-06 — Vendor Evaluation

| Element | Definition |
|---|---|
| Purpose | Decide whether to use a vendor/tool/service, at Rp0 or approved cost |
| Trigger | A tool, API, platform or contractor is proposed |
| Owner | Requester; approver Owner |
| Steps | 1) Identify the need and whether an existing tool solves it. 2) Check cost model, free-tier limits, terms, data handling, exit/portability. 3) Record lock-in and privacy risk. 4) If any cost → `TPL-23`. 5) Record decision |
| Evidence | Vendor evaluation note (in `TPL-02` or memo) |
| Controls | No payment details; no trial that requires billing; no vendor chosen without a need traced to a gate |
| Approval | Owner |
| Records | Decision memo; `16-REG-06` if paid |
| Review frequency | Per vendor |

## SOP-07 — Partnership Onboarding

| Element | Definition |
|---|---|
| Purpose | Bring a partner in without creating rights, brand or religious-authority risk |
| Trigger | A partnership proposal |
| Owner | Brand & Distribution; approver Owner |
| Steps | 1) Due diligence (`TPL-22`). 2) Define scope in writing (what is shared, who speaks, brand use). 3) Rights check if partner content used. 4) Privacy check if any data shared (normally none). 5) Decision memo; agree review/stop date |
| Evidence | `TPL-22`, written scope |
| Controls | No exclusivity by default; no implied endorsement; no religious authority claims |
| Approval | Owner |
| Records | Decision register, partner record |
| Review frequency | Per partner |

## SOP-08 — Customer Support

| Element | Definition |
|---|---|
| Purpose | Answer learners respectfully within honest boundaries |
| Trigger | A support message |
| Owner | Operations |
| Steps | 1) Acknowledge within the stated period. 2) Answer if in scope; if it is a religious ruling/question → redirect to a qualified teacher, do not answer as authority. 3) If it is a bug/issue → open complaint record (TPL-27). 4) Never ask for unnecessary personal data |
| Evidence | Support log (date, category, resolution) |
| Controls | Support boundary stated on product; privacy respected |
| Approval | — |
| Records | `TPL-27` where applicable |
| Review frequency | Monthly review of themes |

## SOP-09 — Complaint Handling

| Element | Definition |
|---|---|
| Purpose | Resolve a learner/product complaint fairly and learn from it |
| Trigger | A complaint (quality, access, payment, content) |
| Owner | Operations; Owner for remedies |
| Steps | 1) Record (`TPL-27`). 2) Triage severity. 3) Investigate. 4) Offer resolution (fix/correction/refund if sold and approved). 5) Record root cause + corrective action (`TPL-28`) if systemic |
| Evidence | Complaint record + resolution note |
| Controls | Root cause required for repeat complaints; refunds only if terms allow |
| Approval | Owner for refund/exception |
| Records | `16-REG-12` |
| Review frequency | Monthly |

## SOP-10 — Correction & Takedown

| Element | Definition |
|---|---|
| Purpose | Correct inaccurate content quickly and honestly |
| Trigger | Content error report, rights complaint, reviewer flag, self-detection |
| Owner | Content owner; Owner approves takedown |
| Steps | 1) Assess severity. 2) If credible risk → unpublish/restrict within 24h. 3) Preserve version + evidence. 4) Correct via new version; re-review if religious content. 5) Record. 6) Re-release through gates. 7) Notify affected users where appropriate |
| Evidence | Correction record, new version, review |
| Controls | No silent edits; corrected versions keep history |
| Approval | Owner for takedown/re-release |
| Records | `16-REG-12`; content register version history |
| Review frequency | Per event |

## SOP-11 — Incident Management

| Element | Definition |
|---|---|
| Purpose | Contain and learn from incidents (privacy, security, content, rights, governance) |
| Trigger | Any incident or credible risk report |
| Owner | Owner; technical/privacy delegate as needed |
| Steps | 1) Contain (stop the harm: unpublish, revoke access, disable feature). 2) Record (`TPL-26`): what, when, impact, data/people affected. 3) Assess severity. 4) Notify where legally/ethically required. 5) Root cause + corrective action (`TPL-28`). 6) Close with owner sign-off. 7) Update risk register |
| Evidence | Incident report, corrective action, closure note |
| Controls | Preserve logs; do not destroy evidence; do not publicly speculate |
| Approval | Owner |
| Records | `16-REG-12`, `16-REG-10` |
| Review frequency | Per event; post-incident review |

## SOP-12..14 — see `10-VO-03`

| SOP | Name | Location |
|---|---|---|
| SOP-12 | Records retention | `10-VO-03` §3 |
| SOP-13 | Access & credential governance | `10-VO-03` §4 |
| SOP-14 | Operational handover | `10-VO-03` §5 |

## SOP quality standard (all SOPs)

Every SOP must state: purpose, scope, trigger, owner, prerequisites, ordered steps, required evidence, quality controls, exceptions, approval, records, review frequency — and what "done" looks like. A designed SOP is not evidence of execution.
