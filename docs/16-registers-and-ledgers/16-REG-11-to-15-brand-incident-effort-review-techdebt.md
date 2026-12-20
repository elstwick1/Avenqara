# AVENQARA — Registers REG-11 to REG-15 (Brand, Incidents, Owner Effort, Qualified Reviews, Technical Debt)

**Document ID:** AVQ-REG-11-15 · **Version:** 1.0 · **Status:** Canonical registers (living) · **Owner:** Brand & Distribution / Trust & Quality / Finance & Operations / Application & Technology · **Last reviewed:** 2026-12-20  
**Purpose:** Living registers for brand assets, incidents/corrections, owner effort, qualified review records and technical debt.  
**Related:** `06-BR-02`, `10-VO-02`, `12-TQ-02`, `11-AT-02`, `13-PM-01`  
**Review frequency:** Monthly · **Change history:** 1.0 — 2026-12-20 initial issue (registers initialised).

## REG-11 — Brand Asset Register

| Brand ID | Name | Type | Version | Origin | License / permitted use | Clearance status | Owner | Next review |
|---|---|---|---|---|---|---|---|---|
| AVQ-BRD-001 | AVENQARA | Name (working candidate) | — | internal | n/a | UNCLEARED — screening not done (D-007) | Owner | before any brand investment |
| AVQ-BRD-002 | Design tokens (concept) | Palette/type tokens | 0.1 | internal | internal | n/a | Brand & Distribution | quarterly |
| — | Logo/wordmark | — | — | — | — | (none exists) | — | — |

**Clearance status vocabulary:** `uncleared` · `screening done` · `legal advice pending` · `cleared for use`.
**Rule:** no claim of trademark/registration; no paid search/filing without Owner approval.

## REG-12 — Incident, Correction, Complaint & Corrective Action Register

### A. Incidents
| ID | Date | Type | Severity | Summary | Containment | Status | Closed |
|---|---|---|---|---|---|---|---|
| — | (empty) | — | — | — | — | — | — |

### B. Content corrections
| Correction ID | Date | Asset ID + version | Problem | Action (patch/unpublish/replace) | New version | Reviewer | Status |
|---|---|---|---|---|---|---|---|
| — | (empty) | — | — | — | — | — | — |

### C. Complaints
| Complaint ID | Date | Category | Summary | Resolution | Status |
|---|---|---|---|---|---|
| — | (empty) | — | — | — | — |

### D. Corrective actions
| CAR ID | Source | Problem | Root cause | Action | Owner | Due | Status |
|---|---|---|---|---|---|---|---|
| — | (empty) | — | — | — | — | — | — |

**Rule:** empty means no incident/correction/complaint has been recorded — not that none occurred; the register is a control that only works when used (SOP-11).

## REG-13 — Owner Effort Ledger

| Week ending | Function (Venture Office / Studio / Vault / Research / Product / Distribution / Trust / Ops / Tech) | Hours | Activity / outcome | Notes |
|---|---|---|---|---|
| — | (no entries yet — no weekly cycle executed) | — | — | — |

**Rule:** owner effort is a real cost; record at weekly review; report monthly (F-05).
**Baseline:** not measured yet.

## REG-14 — Qualified Review Records Register

| Review ID | Date | Asset ID + version | Scope | Reviewer (consented) | Qualification basis | Decision | Conditions | Re-review trigger |
|---|---|---|---|---|---|---|---|---|
| — | (empty — no qualified reviewer engaged) | — | — | — | — | — | — | — |

**Rule:** the full record is TPL-08; this register indexes them. No record = no approval (12-TQ-02).

## REG-15 — Technical Debt Register

| ID | Item | Area | Impact | Proposed action | Status | Owner |
|---|---|---|---|---|---|---|
| TD-01 | `revokeCurrentSession` not awaited → logout race | Auth | Medium | await/confirm revocation | OPEN | Application & Technology |
| TD-02 | AI safety is prompt-based, no deterministic enforcement | AI | High if enabled | keep disabled; add output policy if enabled | OPEN | Application & Technology |
| TD-03 | Single `primary` Durable Object concentrates state | Data | Medium | measure before scaling | OPEN | Application & Technology |
| TD-04 | Fixed-window rate limiter (DB-backed) | Security | Low–Med | revisit at scale | OPEN | Application & Technology |
| TD-05 | No backup/restore drill for DO SQLite | Ops | High | perform + document drill | OPEN | Application & Technology |
| TD-06 | Publish gate checks field presence, not evidence truth | Governance | Medium | evidence-link requirement; manual audit | OPEN | Application & Technology |
| TD-07 | No browser E2E / screen-reader QA | QA | Medium | manual QA pass | OPEN | Application & Technology |
| TD-08 | Interval ladder labelled heuristic in UI | Product | Low | confirm UI label | OPEN | Application & Technology |
| TD-09 | Provider-specific AI defaults in `wrangler.jsonc` (DeepSeek) vs provider-neutral policy | Governance | Medium | owner decision D-020 | OPEN | Owner |
| TD-10 | `ADMIN_EMAIL` var = legacy sparkmind.support@gmail.com | Config | Low | decide before next deploy | OPEN | Owner |
| TD-11 | Landing copy references legacy email in `src/client/pages/public.tsx` | Config | Low | update with owner decision | OPEN | Owner |
| TD-12 | `X-Test-Date` override depends on `TESTING_MODE` | Security | Low | verify never set in prod | OPEN | Application & Technology |

**Rule:** debt is not closed by deletion from this table; close with a commit/change reference and date.
