# AVENQARA — Product Portfolio Strategy, Taxonomy, Prioritization & Lifecycle

**Document ID:** AVQ-DOC-PP-01 · **Version:** 1.0 · **Status:** Canonical (extends `05-product-portfolio-and-offer-architecture.md`) · **Owner:** Product Portfolio · **Last reviewed:** 2026-12-20  
**Purpose:** Define how the venture selects, prioritizes, develops, validates, releases, maintains and retires products — independent of the application.  
**Scope:** Products/offers only. Application governance is in `11-AT-*`.  
**Related:** `AVENQARA-VENTURE-PRODUCT-APPLICATION-BOUNDARIES.md`, `05-PP-02`, `08-CM-*`, `14-RS-02`  
**Review frequency:** Quarterly · **Change history:** 1.0 — 2026-12-20 initial issue.

## 1. Product portfolio strategy

**Rule:** a product is a discrete, named solution to a defined learner/institutional job that can be acquired, used and evaluated on its own. It is not the venture, and it does not have to be software.

**Current portfolio state (2026-12-20):** zero validated products. Candidates only (`16-REG-05`).

## 2. Product taxonomy (formats to evaluate, not assume)

| Code | Format | Typical job | Example status |
|---|---|---|---|
| PF-01 | Digital learning resource (kit/workbook) | start/restart clarity | CANDIDATE (D-009) |
| PF-02 | Printable planner / tracker | plan a routine | CANDIDATE |
| PF-03 | Structured self-study program | complete a bounded journey | CANDIDATE |
| PF-04 | Guided practice system | run sessions/reviews consistently | HYPOTHESIS |
| PF-05 | Educator toolkit | teach/assist learners | HYPOTHESIS |
| PF-06 | Institutional resource / license | run a program at scale | HYPOTHESIS |
| PF-07 | Membership | ongoing access + updates | HYPOTHESIS — not a default |
| PF-08 | Licensing (content or method expression) | use our assets | HYPOTHESIS |
| PF-09 | Software-enabled service | do something only software can | HYPOTHESIS |
| PF-10 | Application (as a product) | — | NOT ASSUMED |

Every candidate records its format code; a product is not validated by its format.

## 3. Product opportunity register (structure — live in `16-REG-05`)

Fields: Opportunity ID; title; segment; job ID; problem evidence; proposed format; asset requirement; stage; score; next action; owner; date.

## 4. Product prioritization framework

Score 0–3 per dimension:

| Dimension | 0–3 |
|---|---|
| Problem evidence strength (ledger) | none → strong |
| Segment fit (selected segment?) | weak → strong |
| IP readiness (assets exist/cleared?) | none → ready |
| Rights & review feasibility | blocked → straightforward |
| Delivery effort (inverse) | heavy → light |
| Cost to serve (inverse) | high → low |
| Distribution fit (channel exists?) | none → exists |
| Testability at Rp0 | hard → easy |

Sum /24: ≥16 strong; 10–15 explore; <10 park. **Gate rule:** no product may be released without passing validation (G4) and release readiness (G5) regardless of score.

## 5. Product development lifecycle

```
CANDIDATE → OPPORTUNITY BRIEF → EVIDENCE REVIEW → PRODUCT BRIEF (spec)
  → ASSET BUILD → REVIEWS (rights, qualified, editorial/accessibility)
  → PROTOTYPE / MANUAL TEST → VALIDATION → RELEASE GATE → RELEASE
  → SUPPORT & MEASURE → REVISE | MAINTAIN | RETIRE
```

| Stage | Required record | Gate |
|---|---|---|
| Candidate | `16-REG-05` row | — |
| Opportunity brief | `TPL-02` | — |
| Evidence review | evidence ledger references | G2 |
| Product brief | `TPL-16` | — |
| Asset build | asset register rows + reviews | G3 |
| Prototype/test | experiment card / validation report `TPL-17` | G4 |
| Release | release checklist `TPL-18` | G5 |
| Measure | product scorecard (`13-PM-01`) | — |

## 6. Product scorecard dimensions

Use (adoption, completion of the defined outcome, usefulness/self-report, satisfaction, refunds, support burden, contribution margin, repeat purchase). Definitions in `13-PM-01`. No targets before baselines.

## 7. Product retirement policy

A product may be retired when: evidence shows it is not useful; rights/review lapses; support burden exceeds value; superseded by a better product; or it creates harm. Retirement requires an asset review form (`TPL-05`) for dependent assets, customer communication plan where sales occurred, and a decision memo. Retired products stay recorded.

## 8. Portfolio review (quarterly)

For each product: INVEST / MAINTAIN / VALIDATE / PAUSE / RETIRE + evidence + opportunity cost. Output goes into `TPL-32` §B.

## 9. Anti-patterns

Locking price before evidence; choosing software by default; launching more than one product at once; counting a candidate as a product; using the app as the product definition.
