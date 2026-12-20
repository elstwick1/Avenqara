# AVENQARA — Unit Economics, Contribution Margin, Cost-to-Serve, Break-even & Scenario Planning

**Document ID:** AVQ-DOC-FE-02 · **Version:** 1.0 · **Status:** Canonical · **Owner:** Finance & Operations · **Last reviewed:** 2026-12-20  
**Purpose:** Define the unit economics model, its formulas, assumptions, unknowns and sensitivity — transparently, with no fabricated forecasts.  
**Scope:** Economics of offers. No revenue, cost or forecast is asserted as fact.  
**Related:** `AVENQARA-FINANCE-AND-UNIT-ECONOMICS-CONTROL.md`, `08-CM-01`, `TPL-29`, `TPL-33`  
**Review frequency:** Quarterly · **Change history:** 1.0 — 2026-12-20 initial issue.

## 1. Definitions (normative)

| Term | Formula / definition |
|---|---|
| Gross revenue | customer payments before deductions |
| Net revenue | gross − refunds − discounts − applicable indirect taxes |
| Variable cost | cost that rises with each sale (payment fees, per-unit delivery, support time) |
| Contribution margin (per order) | net revenue per order − variable cost per order |
| Contribution margin rate | contribution margin ÷ net revenue |
| CAC | attributable acquisition spend ÷ new paying customers. **Not meaningful when spend = 0 or attribution is incomplete** |
| Cost to serve | variable delivery + support + platform cost per active customer, per period |
| Owner effort | hours by function (not cash; tracked separately in `16-REG-13`) |
| Break-even volume | fixed costs ÷ contribution margin per order |
| Refund rate | refunded orders ÷ paid orders (same cohort) |

**Rule:** owner effort is never assumed free. When reporting unit economics, also report the owner-hours per order.

## 2. Unit economics worksheet (structure — `TPL-29`)

| Field | Value | Label |
|---|---|---|
| Product ID + version | | FACT |
| Price (gross) | TBD | HYPOTHESIS |
| Payment/platform fee (e.g. % + fixed) | TBD — depends on provider (not chosen) | ASSUMPTION |
| Refund rate assumption | TBD | ASSUMPTION |
| Applicable tax | TBD — needs Indonesian tax advice | UNKNOWN |
| Cost per order (delivery) | ~Rp0 for digital file (bandwidth on free tier) | ASSUMPTION |
| Support cost per order (minutes × hourly value of own time) | TBD | ASSUMPTION |
| Owner-hours to create (one-off) | TBD | ESTIMATE |
| Owner-hours to maintain per month | TBD | ESTIMATE |
| Fixed monthly cost | Rp0 currently | FACT |
| Contribution per order | formula | DERIVED |
| Break-even volume | formula | DERIVED |

**Current state:** deliberately blank — no product exists. Any filled number must be labelled and sourced.

## 3. Break-even analysis

Break-even volume (orders per month) = fixed monthly cost ÷ contribution per order.

If fixed cost = Rp0, break-even = 0 orders in cash terms — **but** the real constraint is owner time: "break-even in owner-hours" = owner-hours to deliver + support ÷ owner-hours per order. Report both.

## 4. Scenario planning (transparent, not a forecast)

For any candidate offer, provide three scenarios — pessimistic / base / optimistic — each stating all assumptions explicitly:

| Scenario | Price | Conversion | Refund % | Support min/order | Owner-hours/month | Result |
|---|---|---|---|---|---|---|
| Pessimistic | | | | | | contribution, hours/order |
| Base | | | | | | |
| Optimistic | | | | | | |

**Rules:**
- Every number has a source or an `ASSUMPTION` label.
- Show sensitivity: which input, if doubled or halved, changes the decision.
- Unknowns that block: tax treatment, payment provider fees, legal requirements.
- Never present a scenario as a projection or promise.

## 5. 90-day cash forecast template (fields)

Week 0 opening cash; weekly rows: approved spend (from `16-REG-06`), revenue (from `16-REG-07`), commitments due; closing cash. Includes a line for pending budget decisions (reviewer, legal, domain). Since current spend is Rp0, the forecast is expected to be flat until the Owner approves any budget.

## 6. Monthly financial report (structure — `TPL-33`)

Period; cash in/out; approved-but-unspent; commitments; revenue by product; refunds; owner-hours by function; unit economics per product (if any); risks; decisions needed.

## 7. Financial risk register (summary — full rows live in `16-REG-10` under R-FIN)

Unapproved spend; auto-billing; quota exhaustion (precedent: D1 quota was full at implementation time); no budget for qualified review/legal; tax ambiguity; refund exposure; hidden owner-time cost.

## 8. What we will not do

Produce revenue projections without data; quote market size; assume free tiers are permanent; treat owner labour as zero cost; hide assumptions in a spreadsheet.
