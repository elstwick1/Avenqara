# AVENQARA — Financial Operating Policy, Budget Framework, Cash Management & Registers

**Document ID:** AVQ-DOC-FE-01 · **Version:** 1.0 · **Status:** Canonical (extends `AVENQARA-FINANCE-AND-UNIT-ECONOMICS-CONTROL.md`) · **Owner:** Finance & Operations · **Last reviewed:** 2026-12-20  
**Purpose:** Financial policy, budgeting, cash controls, expense approval, revenue recording and cost classification.  
**Scope:** All money and owner-time commitments.  
**Related:** `AVENQARA-FINANCE-AND-UNIT-ECONOMICS-CONTROL.md`, `09-FE-02`, `TPL-23`, `TPL-24`, `16-REG-06`, `16-REG-07`  
**Review frequency:** Quarterly · **Change history:** 1.0 — 2026-12-20 initial issue.

## 1. Financial operating policy (summary, normative)

1. **Rp0-first.** No paid service, API, credit, actor, domain, subscription, ad, contractor, publishing fee, travel or purchase without an approved Spend Approval Request (`TPL-23`).
2. **No payment details entered** and no paid trial activated without approval.
3. **Free tiers are not permanent.** Record limits and terms before relying on them; verify at decision time.
4. **Owner effort is a cost.** Track hours by function; unpaid labour is not zero cost.
5. **No revenue claims.** Until a payment is actually received and recorded, revenue = 0.
6. Any commitment (even free-tier signup with future billing) is recorded with renewal/overage risk.
7. All financial activity is documented in the registers (`16-REG-06`, `16-REG-07`).

## 2. Budget framework

### 2.1 Current budget

| Category | Monthly budget | Status |
|---|---|---|
| Software/infrastructure (Cloudflare) | Rp0 (free plan) | in use — limits must be checked |
| Tools & subscriptions | Rp0 | — |
| Contractors / specialists (e.g. qualified reviewer) | Rp0 — **note:** a qualified reviewer may require a fee; PENDING decision | OPEN |
| Advertising / promotion | Rp0 | — |
| Legal / compliance advice | Rp0 — **may require paid advice** | PENDING decision |
| Domain / brand registration | Rp0 | PENDING decision |

**OPEN BUDGET DECISIONS (for the Owner):** whether to fund a qualified Quran educator review, an Indonesian legal review, a domain, or a trademark filing. Until decided, these are blockers, not costs.

### 2.2 Budget change process

1. Proposal with purpose, amount, alternatives, expected benefit, and which gate it unblocks.
2. Owner approval recorded in `decision-register.md`.
3. Entry in budget table above; spend recorded in `16-REG-06`.

## 3. Cash management SOP (SOP FE-01)

**Purpose:** Keep an accurate, simple view of money in/out.
**Trigger:** any expense, commitment, or receipt.
**Owner:** Finance (Owner).
**Steps:**
1. Before any spend: fill `TPL-23` (purpose, supplier, price, currency, tax, billing frequency, renewal/cancel, overage/auto-billing risk, alternatives, approval).
2. When approved: enter in `16-REG-06` (date, category, amount, currency, evidence link, approver).
3. On receipt of money (if any): enter in `16-REG-07` (date, payer ref/anonymised, product, amount, fees, tax, refund status).
4. Monthly: reconcile the cash ledger, record owner-hours in `16-REG-13` (owner effort ledger), produce `TPL-24` monthly cash summary.
5. Report at Monthly Operating Review (actually spent vs approved).

**Controls:** no approval = not a valid expense; refunds recorded as negative revenue; store receipts/links.

## 4. Expense & approval register (structure — `16-REG-06`)

Fields: Entry ID; date; category; description; supplier; amount; currency; tax; billing frequency; renewal date; approval ID; approver; evidence link; status (requested/approved/paid/cancelled).

## 5. Revenue register (structure — `16-REG-07`)

Fields: Entry ID; date; product ID + version; channel; gross amount; fees; refunds; tax; net amount; buyer type (individual/institution); invoice/receipt ref; notes. **No personal data beyond what invoicing requires.**

## 6. Cost classification

| Code | Category | Examples |
|---|---|---|
| C-INF | Infrastructure | Cloudflare (free tier), domain (if approved) |
| C-TOOL | Tools & software | subscriptions (none approved) |
| C-CONT | Content production | editor, designer, reviewer fees |
| C-REV | Review & expert | qualified religious review, learning-science review |
| C-LEG | Legal & compliance | legal advice, trademark filing |
| C-DIST | Distribution | ads (none), platform fees |
| C-SUP | Support | support tooling, time |
| C-PAY | Payment processing | gateway fees, chargebacks |
| C-TAX | Tax | applicable indirect taxes |
| C-OTH | Other | misc |

## 7. Financial risk register (summary)

| Risk | Control |
|---|---|
| Accidental paid subscription/auto-upgrade | read terms; record renewal; approval gate |
| Cloudflare quota exhaustion (as happened with D1) | monitor usage; document limits |
| No budget for qualified review | explicit decision on whether to fund; if not, gate stays closed |
| Refund/consumer exposure (Indonesia) | terms + legal review before selling |
| Tax obligation unclarified | legal/tax check before first revenue |
| Hidden time cost | owner-hours ledger |

## 8. Monthly close

Monthly: record all entries; compute total spend (cash) and owner-hours; compare with approved; note any unapproved spend as an incident; update `CANONICAL-STATUS.md` if it changes a fact.
