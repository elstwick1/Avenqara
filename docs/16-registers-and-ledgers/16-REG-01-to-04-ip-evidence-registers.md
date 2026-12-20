# AVENQARA — Registers REG-01 to REG-04 (IP Portfolio, Contributors, Third-Party Rights, Evidence Ledger)

**Document ID:** AVQ-REG-01-04 · **Version:** 1.0 · **Status:** Canonical registers (living) · **Owner:** IP & Rights Steward / Research & Evidence · **Last reviewed:** 2026-12-20  
**Purpose:** The living registers for IP assets, contributors, third-party rights and research evidence.  
**Related:** `02-IP-01`, `02-IP-03`, `04-RI-02`, `AVENQARA-IP-ASSET-REGISTER.md`  
**Review frequency:** Monthly · **Change history:** 1.0 — 2026-12-20 initial issue; registers initialised empty/initial.



## REG-01 — IP Asset Master Register

> Primary detailed inventory: `docs/AVENQARA-IP-ASSET-REGISTER.md` (v0.1). This register is the structured ledger that extends it. One row per independently versioned asset.

| Asset ID | Name | Category | Origin | Version | Maturity | Rights status | Review status | Owner role | Next review | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| AVQ-STR-001 | IP-first ecosystem charter | STR | internal | 0.1.0 | CREATED | internal-origin claimed | founder review pending | Venture Office | 2027-03-20 | `docs/IP-FIRST-ECOSYSTEM-ASSET-PORTFOLIO.md` |
| AVQ-STR-002 | Venture master charter | STR | internal | 1.2 | CREATED | internal-origin claimed | — | Venture Office | 2027-03-20 | `docs/00-venture-master-charter.md` |
| AVQ-LRN-001 | Learning Framework v0.1 | LRN | internal | 0.1-draft | SPECIFIED | internal-origin claimed | NOT REVIEWED (no qualified reviewer) | Learning IP Studio | 2027-03-20 | `docs/AVENQARA-LEARNING-FRAMEWORK-v0.1.md` |
| AVQ-SW-001 | Learner web application | SW | internal | 0.2.0 | CREATED (implemented) | internal-origin claimed | contributor record incomplete | Application & Technology | 2027-03-20 | `src/` |
| AVQ-SW-002 | Learner plan/practice/review/progress workflows | SW | internal | 0.2.0 | CREATED (implemented) | internal-origin claimed | tests exist; efficacy not validated | Application & Technology | 2027-03-20 | — |
| AVQ-SW-003 | Admin content governance & revision workflow | SW | internal | 0.2.0 | CREATED (implemented) | internal-origin claimed | gate checks fields not evidence | Application & Technology | 2027-03-20 | — |
| AVQ-GOV-001 | Privacy/export/delete/consent controls | SW | internal | 0.2.0 | CREATED (implemented) | internal-origin claimed | legal adequacy unverified | Application & Technology | 2027-03-20 | — |
| AVQ-CNT-001 | Existing general study-skills library (5 guides reported) | CNT | internal | — | CREATED (published per report) | internal-origin claimed (item-level audit pending) | editorial only | Learning IP Studio | 2027-01-20 | item-level inventory needed |
| AVQ-CNT-002 | Quran curriculum placeholders | CNT | internal | — | CANDIDATE (BLOCKED) | n/a (no content) | n/a | Learning IP Studio | — | must not publish |
| AVQ-RES-001 | Market & competitor research plan | RES | internal | 0.1 | SPECIFIED | internal-origin claimed | discovery not done | Research & Evidence | 2027-01-20 | — |
| AVQ-BRD-001 | AVENQARA name and brand direction | BRD | internal | — | CANDIDATE | clearance unconfirmed | — | Brand & Distribution | before investment | D-007 |
| AVQ-DIST-001 | Editorial/distribution system | DIST→CNT | internal | 0.1 | SPECIFIED | internal-origin claimed | no channel evidence | Brand & Distribution | 2027-03-20 | — |
| AVQ-COM-001 | Start/Restart Hifz Kit (candidate) | COM | internal | — | CANDIDATE | not created | — | Product Portfolio | — | D-009 |
| AVQ-OPS-001 | Content production/review SOPs | OPS | internal | 1.0 | CREATED | internal-origin claimed | — | Finance & Operations | 2027-03-20 | once executed → evidence |

**Rule:** do not add an asset row without its brief (TPL-04) or a named origin. Do not change a state without the evidence required by `02-IP-02` §1.

## REG-02 — Contributor & Background IP Register

### A. Contributor records

| Contributor ID | Name/handle | Role | Scope | Assets | Basis | Agreement status | Evidence | Date |
|---|---|---|---|---|---|---|---|---|
| CTB-001 | elstwick1 (owner) | owner / author | all current docs & code | all existing | owner | to be confirmed | git history | 2026-12-20 |
| — | (no external contributors recorded) | — | — | — | — | — | — | — |

**Note:** contributor records for existing code/docs are incomplete (audit finding). No contributor agreement is recorded; assets remain `internal-origin claimed` and not commercially cleared. → OPEN.

### B. Background IP declarations

| ID | Description | Owner | How used | Permission basis | Evidence |
|---|---|---|---|---|---|
| — | (none recorded) | — | — | — | — |

## REG-03 — Third-Party Rights Register

| ID | Element | Origin / publisher | Edition / version | Source URL | Date accessed | License | Permitted uses | Attribution | Expiry | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| — | (none recorded yet) | — | — | — | — | — | — | — | — | — |

**Note:** dependency (SBOM) license inventory has not been produced. Known runtime dependencies: hono, react, react-dom, zod; dev: vite, vitest, typescript, wrangler, @cloudflare/workers-types, @vitejs/plugin-react, @types/*. Each license must be recorded before commercial distribution. → OPEN (G1).

## REG-04 — Evidence Ledger

| Evidence ID | Date | Topic / research question | Finding | Label | Source | Confidence | Linked records |
|---|---|---|---|---|---|---|---|
| — | (empty — no research executed) | — | — | — | — | — | — |

**Rule:** every assertion in a document or decision that relies on research must reference an Evidence ID or be labelled HYPOTHESIS/ASSUMPTION. The ledger is the only place where research findings become citable.

## Update rules

- Append-only; corrections are new rows referencing the old ID (never silent edits).
- Each row: who added, when.
- Monthly review: check the register against `CANONICAL-STATUS.md`.
