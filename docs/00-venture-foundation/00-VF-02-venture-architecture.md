# AVENQARA — Venture Architecture

**Document ID:** AVQ-DOC-VF-02 · **Version:** 1.0 · **Status:** Canonical (operational architecture) · **Owner:** Venture Office · **Last reviewed:** 2026-12-20  
**Purpose:** Describe the venture as a set of layers, capabilities and relationships.  
**Scope:** Venture level; product and application layers are named but not specified here.  
**Related:** `AVENQARA-VENTURE-PRODUCT-APPLICATION-BOUNDARIES.md`, `00-VF-01`, `00-VF-03`, `01-VG-01`, `00-VF-04`  
**Review frequency:** Quarterly  
**Change history:** 1.0 — 2026-12-20 initial issue.

## 1. The hierarchy (governing)

```
VENTURE (AVENQARA)
  → IP Portfolio
  → Learning Framework & Knowledge Assets
  → Products & Offers
  → Distribution & Audience
  → Applications & Delivery Infrastructure
  → Commercialization & Partnerships
  → Governance, Finance, Operations & Growth
```

Products are independently defined customer-value propositions. Applications are delivery/operational infrastructure. The venture owns strategy, brand governance, IP, rights, operations and economics.

## 2. Venture architecture — seven systems

| # | System | Purpose | Canonical doc | Current state |
|---|---|---|---|---|
| 1 | Venture Office | strategy, priorities, decisions, risk | `00-VF-01`, `01-VG-*` | Documented; not yet operated in cycles |
| 2 | Learning IP Studio | produce original learning assets | `03-LIS-*` | Designed; no production run recorded |
| 3 | Knowledge & Rights Vault | asset register, provenance, licenses, review records | `02-IP-*`, `16-REG-01..03` | Initial register exists; evidence incomplete |
| 4 | Research & Evidence | discovery, market evidence, experiments | `04-RI-*` | Protocol exists; none executed |
| 5 | Product & Commercialization | select, define, validate, price, release products | `05-PP-*`, `08-CM-*` | Candidates only |
| 6 | Distribution & Audience | editorial, channels, audience | `07-DA-*` | Design only |
| 7 | Trust & Quality | religious review, privacy, security, claims | `12-TQ-*` | Policy design; no review executed |
| 8 | Application & Technology | build/maintain delivery software | `11-AT-*` | One app exists (learner app) |
| 9 | Finance & Operations | cash, effort, SOPs, records, continuity | `09-FE-*`, `10-VO-*` | Policy + templates only |

(Actions in this table: nothing is marked "operational" without a dated execution record.)

## 3. Asset flow through the architecture

```
Research evidence ─→ Asset brief ─→ Creation ─→ Rights/provenance check
   ─→ Qualified review ─→ Release approval ─→ Product packaging
   ─→ Distribution ─→ Usage evidence ─→ Revision ─→ (or retirement)
```

Each arrow is a governed transition with a record (`02-IP-03`).

## 4. Capability boundaries (what each system may NOT do)

| System | May not |
|---|---|
| Venture Office | approve religious content on its own authority |
| Learning IP Studio | publish without rights + review gates |
| Rights Vault | create ownership facts; it only records evidence |
| Research | collect from minors or without consent; promise outcomes |
| Product | launch without validation evidence and release gate |
| Distribution | make claims beyond the claims register |
| Trust & Quality | be self-certified by AI or non-qualified persons |
| Application | introduce features not traced to a product/internal need |
| Finance | authorise spend beyond owner approval |

## 5. Single points of failure (known, accepted for now)

- One accountable owner holds all reserved approvals → continuity plan (`10-VO-03`) defines alternate custody of records/credentials, not authority.
- One qualified reviewer is required for religious content → no substitute; gate stays blocked if absent.
- One application deployer → access & credential governance (`10-VO-03`).

## 6. Interfaces between systems (records)

| From → To | Record |
|---|---|
| Research → Product | Opportunity brief (TPL-02), Evidence ledger (REG-04) |
| Studio → Vault | Asset brief (TPL-04), asset register row (REG-01) |
| Vault → Product | Rights clearance checklist (TPL-06) |
| Trust → Release | Qualified review record (TPL-08), release checklist (TPL-18) |
| Product → Commercialization | Product brief (TPL-16), validation report (TPL-17) |
| Everything → Venture Office | Decision memo (TPL-01), stage-gate record (TPL-32) |

## 7. Architecture change rule

Changing this architecture (adding/removing a system, merging layers) requires a Venture decision memo and an update to `AVENQARA-VENTURE-PRODUCT-APPLICATION-BOUNDARIES.md` if the three-layer boundary is touched.
