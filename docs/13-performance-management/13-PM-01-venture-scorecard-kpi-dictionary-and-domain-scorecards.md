# AVENQARA — Venture Scorecard, KPI Dictionary & Domain Scorecards

**Document ID:** AVQ-DOC-PM-01 · **Version:** 1.0 · **Status:** Canonical (extends `AVENQARA-VENTURE-SCORECARD-AND-METRIC-DICTIONARY.md`) · **Owner:** Venture Office · **Last reviewed:** 2026-12-20  
**Purpose:** One dictionary of every metric the venture uses, separated by layer (venture / IP / product / distribution / finance / trust / application) with definition, owner, source, period and decision use.  
**Scope:** All measurement. No targets are set until baselines exist.  
**Related:** `AVENQARA-VENTURE-SCORECARD-AND-METRIC-DICTIONARY.md`, `14-RS-02`, `TPL-31`, `TPL-32`  
**Review frequency:** Quarterly · **Change history:** 1.0 — 2026-12-20 initial issue.

## 1. Rules

1. Every metric has: ID, name, definition, formula, owner, source system, period, cohort/segment, data-quality note, decision use.
2. **No target before a baseline.** Baseline = first recorded value with its date.
3. No metric may incentivise harm (no streak pressure; no public rankings; no vanity reach as success).
4. If a metric is unavailable, say "not measured" — never estimate silently.
5. Layer separation: venture, product, application and IP metrics are never conflated.
6. Personal data is minimized: aggregate, counts, no unnecessary individual tracking.

## 2. Metric ID scheme

`V-xx` venture · `IP-xx` IP portfolio · `P-xx` product · `D-xx` distribution · `F-xx` finance · `T-xx` trust & quality · `A-xx` application · `L-xx` learning studio.

## 3. KPI dictionary

### 3.1 Venture (V)
| ID | Metric | Definition | Source | Baseline |
|---|---|---|---|---|
| V-01 | Stage gates passed | count of gates with recorded pass decision | `TPL-32` records | 0 documented pass |
| V-02 | Active primary priorities | must be ≤1 | `TPL-30` | — |
| V-03 | Active experiments | must be ≤1 | `TPL-15` | 0 |
| V-04 | Open critical/high risks | count in `16-REG-09` with score ≥10 and status open | risk register | not yet scored |
| V-05 | Decisions recorded per quarter | count in decision register | decision register | — |
| V-06 | Owner-hours per function | hours by function per month | effort ledger `16-REG-13` | not measured |

### 3.2 IP portfolio (IP)
| ID | Metric | Definition | Source |
|---|---|---|---|
| IP-01 | Assets by lifecycle state | count per state | `16-REG-01` |
| IP-02 | Rights completeness % | assets with full provenance/permission evidence ÷ assets requiring it | `16-REG-01`,`16-REG-03` |
| IP-03 | Review coverage % | assets with required review ÷ assets requiring review | `16-REG-14` |
| IP-04 | Overdue reviews | assets past next-review date | `16-REG-01` |
| IP-05 | Commercialized assets | count at COMMERCIALIZED | `16-REG-01` |
| IP-06 | Open corrections | unresolved correction records | `16-REG-12` |

### 3.3 Learning Studio (L)
| ID | Metric | Definition |
|---|---|---|
| L-01 | Assets created per quarter | new asset IDs reaching CREATED |
| L-02 | Median days SPECIFIED→RELEASED | elapsed working days |
| L-03 | Learner tests run | count of E2/E3 tests executed (`03-LIS-03`) |
| L-04 | Corrections per released asset | correction records ÷ released assets |

### 3.4 Product (P)
| ID | Metric | Definition |
|---|---|---|
| P-01 | Activation rate | eligible new users completing the defined first-value event ÷ eligible new users in cohort |
| P-02 | Program completion | users meeting the versioned completion rule ÷ starters |
| P-03 | Repeat use | activated users completing a qualifying event in return window ÷ activated cohort |
| P-04 | Reported usefulness | share of respondents rating useful (state n) |
| P-05 | Refund rate | refunded orders ÷ paid orders in cohort |
| P-06 | Support burden | support minutes per order/customer |
| P-07 | Contribution margin per order | net revenue − variable cost (`09-FE-02`) |

### 3.5 Distribution (D)
| ID | Metric | Definition |
|---|---|---|
| D-01 | Qualified reach | views/impressions in the intended segment using documented platform definition/proxy |
| D-02 | Meaningful engagement | saves/shares/substantive replies (not likes only) |
| D-03 | Resource visits | visits to a resource page from a tracked channel |
| D-04 | Consent-based opt-ins | people who proactively consent to updates |
| D-05 | Owner-hours per channel | hours per channel per month |

### 3.6 Finance (F)
| ID | Metric | Definition |
|---|---|---|
| F-01 | Cash spend | sum of approved expenses in period |
| F-02 | Revenue received | sum of net receipts in period (currently zero) |
| F-03 | Unapproved spend | count (should be 0) |
| F-04 | Commitments due (90 days) | approved-but-unpaid commitments |
| F-05 | Owner-hours (unpaid labour) | hours per month |

### 3.7 Trust & Quality (T)
| ID | Metric | Definition |
|---|---|---|
| T-01 | Claims register compliance | sampled public claims with valid register entries ÷ sampled claims |
| T-02 | Content corrections open | unresolved |
| T-03 | Incidents (open / closed) | count by severity |
| T-04 | Qualified reviews completed | count per quarter |
| T-05 | Accessibility checks passed | releases with completed check ÷ releases |

### 3.8 Application (A)
| ID | Metric | Definition |
|---|---|---|
| A-01 | Availability / error rate | from Cloudflare observability |
| A-02 | Backup restored in drill (date) | last successful drill |
| A-03 | Open technical debt items | count in `11-AT-02` §2 |
| A-04 | Automated tests passing | count / total |
| A-05 | Deploys without incident | deploys − incident-causing deploys |

## 4. Scorecard templates

- **Venture scorecard** (monthly): V-01, V-04, V-06, IP-01/02, D-01/04, F-01/02/05, T-02/03, A-01.
- **Product scorecard** (per product, monthly when live): P-01..P-07.
- **IP portfolio scorecard** (monthly): IP-01..IP-06.
- **Distribution scorecard** (monthly): D-01..D-05.
- **Trust & quality scorecard** (quarterly): T-01..T-05.

## 5. Current baselines

Most metrics are **not measured** because no operating cycle has been executed and no registers yet have entries. First monthly count will set the baseline; do not invent targets.

## 6. Metric change control

Adding/removing a metric requires: reason, decision use, owner; update this doc; retire metrics that do not inform a decision.
