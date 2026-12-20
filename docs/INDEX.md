# AVENQARA — Master Documentation Index & Source-of-Truth Map

**Document ID:** AVQ-DOC-IDX-001 · **Version:** 1.0 · **Status:** Canonical index · **Owner:** Venture Office · **Last reviewed:** 2026-12-20

## 1. Purpose

This index is the single entry point to the AVENQARA documentation system. It states:

- where canonical documentation lives,
- which document is authoritative for each topic (source-of-truth map),
- the status of legacy (pre-restructure) documents,
- how documents are added, changed and retired.

It does not replace any document. Where two documents disagree, the precedence rules in §4 decide.

## 2. Precedence rules

1. **Current-state facts** → `docs/CANONICAL-STATUS.md` (and its cited evidence). If stale elsewhere, the canonical status page wins; fix the stale document.
2. **Boundary decisions** (venture vs product vs application) → `docs/AVENQARA-VENTURE-PRODUCT-APPLICATION-BOUNDARIES.md`.
3. **Decisions** → `docs/decision-register.md` (registered decisions win over narrative text).
4. **Domain policy/procedure** → the canonical domain document listed in §5.
5. **As-built software** → `docs/IMPLEMENTATION_STATUS.md` and the repository itself.
6. Anything else is supporting or historical and must not be cited as authority.

## 3. Evidence classification (required in every material statement)

| Label | Meaning |
|---|---|
| FACT | Verified from a cited artifact, record or primary source |
| OBSERVATION | Recorded from direct inspection or an observed event |
| HYPOTHESIS | A testable proposition not yet evidenced |
| ASSUMPTION | Used for planning; not verified |
| PROPOSAL | Recommended action awaiting decision |
| DECISION | Approved and recorded in the decision register |
| UNVERIFIED | Claimed but not checked by the current author |
| PENDING VALIDATION | Has a defined test, not yet run or not yet conclusive |

A designed process is not an executed process. "Documented" ≠ "operational". "Implemented" ≠ "validated".

## 4. Documentation architecture

```
docs/
  INDEX.md                      ← this file
  CANONICAL-STATUS.md           ← single current-state truth page
  DOCUMENT-DEPENDENCY-MAP.md    ← cross-document dependencies and consistency rules
  00-venture-foundation/
  01-venture-governance/
  02-ip-portfolio/
  03-learning-ip-studio/
  04-research-intelligence/
  05-product-portfolio/
  06-brand/
  07-distribution-audience/
  08-commercialization/
  09-finance-economics/
  10-venture-operations/
  11-application-technology/
  12-trust-quality-compliance/
  13-performance-management/
  14-roadmaps-stage-gates/
  15-operational-templates/
  16-registers-and-ledgers/
  (legacy root-level documents — see §6)
```

### Document naming

- Files: `NN-CODE-NN-kebab-title.md` (e.g. `02-IP-01-ip-master-strategy.md`).
- Document ID inside the file: `AVQ-DOC-<CODE>-<NN>` (e.g. `AVQ-DOC-IP-01`).
- Templates: `AVQ-TPL-<NN>`; Registers: `AVQ-REG-<NN>`; Asset IDs: `AVQ-<CAT>-<NNN>` (see `02-ip-portfolio/02-IP-01-ip-taxonomy-and-naming-standard.md`).

### Required header of every substantial document

Title · Document ID · Version · Status · Owner role · Last reviewed · Purpose · Scope · Related documents · Review frequency · Change history.

Status vocabulary: `Draft` · `Design` · `Operating policy` · `Canonical` · `Proposed` · `Superseded` · `Historical`.

## 5. Source-of-truth map

| Topic | Canonical document | Supporting |
|---|---|---|
| Current venture/product/application state | `CANONICAL-STATUS.md` | `AVENQARA-REPOSITORY-IP-FIRST-AUDIT-2026-12-20.md` |
| Venture mandate, scope, principles | `00-venture-master-charter.md` | `00-venture-foundation/*` |
| Venture vs product vs application | `AVENQARA-VENTURE-PRODUCT-APPLICATION-BOUNDARIES.md` | `00-venture-foundation/00-VF-02-venture-architecture.md` |
| Decision log | `decision-register.md` | `01-venture-governance/*` |
| Decision rights & approvals | `AVENQARA-VENTURE-GOVERNANCE-AND-DECISION-RIGHTS.md` | `01-venture-governance/01-VG-01-decision-rights-and-delegation-matrix.md` |
| Roles & responsibility | `AVENQARA-VENTURE-ORG-AND-RESPONSIBILITY-MAP.md` | `00-VF-02` |
| Operating cadence | `AVENQARA-VENTURE-OPERATING-CADENCE-AND-SOP-CATALOG.md` | `10-venture-operations/10-VO-01-operating-manual-and-cadence.md` |
| SOP detail | `10-venture-operations/10-VO-02-sop-catalog.md` | `AVENQARA-VENTURE-OPERATING-CADENCE-AND-SOP-CATALOG.md` |
| IP strategy, portfolio, lifecycle | `02-ip-portfolio/*` | `IP-FIRST-ECOSYSTEM-ASSET-PORTFOLIO.md` |
| IP asset records | `AVENQARA-IP-ASSET-REGISTER.md` + `16-registers-and-ledgers/*` | `02-ip-portfolio/02-IP-03` |
| Rights, provenance, licenses | `AVENQARA-CONTENT-RIGHTS-PROVENANCE-GOVERNANCE.md` | `02-ip-portfolio/02-IP-03-ownership-contributors-background-ip-and-licensing.md` |
| Learning framework design | `AVENQARA-LEARNING-FRAMEWORK-v0.1.md` | `03-learning-ip-studio/*` |
| Learning IP production/review | `AVENQARA-LEARNING-IP-STUDIO-OPERATING-SYSTEM.md` | `03-learning-ip-studio/03-LIS-02-content-creation-and-review-sops.md` |
| Research strategy & research SOP | `AVENQARA-RESEARCH-AND-MARKET-INTELLIGENCE-OPERATIONS.md` | `04-research-intelligence/*` |
| Discovery plan | `AVENQARA-LEARNER-DISCOVERY-PLAN.md` | `04-research-intelligence/04-RI-02-research-sop-instruments-and-consent.md` |
| Product portfolio & offers | `05-product-portfolio/*` | `05-product-portfolio-and-offer-architecture.md` |
| Brand | `06-brand/*` | `04-brand-strategy-and-governance.md`, `brand-governance.md` |
| Distribution & audience | `AVENQARA-DISTRIBUTION-AND-AUDIENCE-OPERATING-SYSTEM.md` | `07-distribution-audience/*` |
| Commercialization & pricing | `08-commercialization/*` | `03-business-model-and-financial-framework.md`, `products-monetization.md` |
| Finance & unit economics | `AVENQARA-FINANCE-AND-UNIT-ECONOMICS-CONTROL.md` | `09-finance-economics/*` |
| Continuity, records, access | `10-venture-operations/10-VO-03-continuity-records-and-access.md` | — |
| Application as-built state | `IMPLEMENTATION_STATUS.md` | `07-system-architecture-and-technical-design.md` |
| Application governance | `11-application-technology/*` | `18-architecture-decision-records-and-change-control.md` |
| Trust, privacy, religious review | `12-trust-quality-compliance/*` | `13-privacy-security-safeguarding-and-compliance.md`, `safety-quality-privacy.md` |
| Scorecards & KPI dictionary | `AVENQARA-VENTURE-SCORECARD-AND-METRIC-DICTIONARY.md` | `13-performance-management/*` |
| Roadmaps & stage gates | `14-roadmaps-stage-gates/*` | `AVENQARA-VENTURE-PORTFOLIO-AND-STAGE-GATE-ROADMAP.md`, `16-roadmap-stage-gates-and-delivery-plan.md` |
| Templates | `15-operational-templates/*` | — |
| Registers & ledgers | `16-registers-and-ledgers/*` | — |

## 6. Legacy root-level documents — status

These pre-date the domain restructure. They are **retained in place** (no path changes, no broken links) and classified as follows.

| Document | Classification | Notes |
|---|---|---|
| `00-venture-master-charter.md` | Canonical | Venture mandate & scope |
| `01-venture-operating-model.md` | Canonical | Extended by `00-venture-foundation/00-VF-03` |
| `02-market-research-and-competitive-intelligence.md` | Supporting | Superseded in method by `04-research-intelligence/*` |
| `03-business-model-and-financial-framework.md` | Supporting | Superseded in method by `08-commercialization/*`, `09-finance-economics/*` |
| `04-brand-strategy-and-governance.md` | Supporting | Superseded by `06-brand/*` |
| `05-product-portfolio-and-offer-architecture.md` | Supporting | Superseded by `05-product-portfolio/*` |
| `06-prd-product-requirements.md` | Canonical (application scope) | Requirements baseline for existing learner app |
| `07-system-architecture-and-technical-design.md` | Canonical (architecture) | As-built baseline |
| `08-data-model-api-and-integration-spec.md` | Supporting | Conceptual contract; schema as-built in `src/server/db/schema.sql` |
| `09-learning-science-and-curriculum-framework.md` | Supporting | Superseded by `03-learning-ip-studio/*` |
| `10-ux-information-architecture-and-design-system.md` | Supporting | Application UX |
| `11-content-editorial-and-distribution-strategy.md` | Supporting | Superseded by `07-distribution-audience/*` |
| `12-customer-support-and-operations-playbook.md` | Supporting | Superseded by `10-venture-operations/*` |
| `13-privacy-security-safeguarding-and-compliance.md` | Supporting | Superseded by `12-trust-quality-compliance/*` |
| `14-metrics-experimentation-and-quality-framework.md` | Supporting | Superseded by `13-performance-management/*` |
| `15-risk-register-and-contingency-plans.md` | Supporting | Register now at `16-registers-and-ledgers/16-REG-10-risk-register.md` |
| `16-roadmap-stage-gates-and-delivery-plan.md` | Historical | Superseded by `14-roadmaps-stage-gates/*` |
| `17-prd-template-and-requirements-traceability.md` | Supporting | Template now in `15-operational-templates/` |
| `18-architecture-decision-records-and-change-control.md` | Canonical (ADR method) | Used by `11-application-technology/*` |
| `AVENQARA-*` operating-series documents | Canonical for their domain | Listed in §5 above |
| `AVENQARA-REPOSITORY-IP-FIRST-AUDIT-2026-12-20.md` | Evidence record | Dated audit; not a live status page |
| `IP-FIRST-ECOSYSTEM-ASSET-PORTFOLIO.md` | Canonical (IP charter) | Extended by `02-ip-portfolio/*` |
| `IMPLEMENTATION_STATUS.md` | Canonical (as-built) | Dated 2026-12-19 snapshot |
| `TEST_REPORT.md`, `TRACEABILITY.md` | Evidence records | Dated snapshots |
| `decision-register.md` | Canonical | Living log |
| `venture-strategy.md`, `research-validation.md`, `learning-ip-curriculum.md`, `products-monetization.md`, `content-distribution.md`, `customer-journey-ux.md`, `safety-quality-privacy.md`, `roadmap-execution.md`, `technology-architecture.md`, `master-prompts.md` | Supporting / historical | Early working notes; do not cite as authority where a canonical doc exists |

## 7. Document control

- New document → assign next free ID in its domain, add a row to §5 if it becomes canonical for a topic, add it to this index.
- Change → update version, change history, `Last reviewed`.
- Retirement → mark `Superseded`, link the replacement; do not delete historical evidence records.
- A document may only claim a capability is **operational** when a dated record (register row, completed template, review record) proves execution.
- Review frequency: canonical docs quarterly; registers monthly; as-built status after every approved production change.

## 8. Known documentation gaps (tracked, not hidden)

| Gap | Where tracked |
|---|---|
| Legal / tax / privacy review not performed | `12-TQ-04`, `16-REG-10` |
| No executed research, experiments or interviews | `16-REG-04` (empty) |
| No qualified Quran educator engaged; no exactly-specified curriculum | `12-TQ-03`, `03-LIS-*` |
| Contributor / ownership evidence for existing code and docs incomplete | `16-REG-01` |
| Dependency (SBOM) license inventory not produced | `02-IP-03` |
| No backup/restore drill for the Durable Object store | `11-AT-03` |
| AI disabled; provider config in `wrangler.jsonc` is a pending decision | `decision-register.md` (D-020) |

## 9. Change history

| Version | Date | Change |
|---|---|---|
| 1.0 | 2026-12-20 | Initial canonical index, source-of-truth map and legacy classification |

## 7. Execution verification records

- [Post-Build Verification & Execution Baseline](AVENQARA-POST-BUILD-VERIFICATION.md) — repository-only inspection, material discrepancies, authorization boundaries, and prioritized safe execution backlog. This is not a live production or legal/security audit.
