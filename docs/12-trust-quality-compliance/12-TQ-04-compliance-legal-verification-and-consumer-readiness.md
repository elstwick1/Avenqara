# AVENQARA — Compliance, Legal Verification Register & Consumer Protection Readiness

**Document ID:** AVQ-DOC-TQ-04 · **Version:** 1.0 · **Status:** Canonical · **Owner:** Trust & Quality · **Last reviewed:** 2026-12-20  
**Purpose:** Track every legal/tax/regulatory matter that needs qualified Indonesian advice, without providing legal conclusions.  
**Scope:** Legal, tax, privacy, consumer, platform, entity matters.  
**Related:** `12-TQ-03`, `09-FE-01`, `16-REG-10` (legal verification register), `16-REG-09` (risk register)  
**Review frequency:** Quarterly · **Change history:** 1.0 — 2026-12-20 initial issue.

## 1. Rule

This document and the venture's documents are **not legal advice**. Every statement here is a "matter to verify", not a conclusion. A matter is closed only when qualified advice or an official source is recorded in `16-REG-10`.

## 2. Legal & regulatory verification register (structure — `16-REG-10`)

Fields: Item ID (`LV-NNN`); topic; question; why it matters; source sought (advisor/official site); status (`not started` / `researching` / `advice requested` / `advice received` / `not applicable`); evidence; owner; date; next review.

## 3. Initial matters to verify (all NOT STARTED)

| ID | Matter | Why it matters | Trigger |
|---|---|---|---|
| LV-01 | Business entity & legal form (PT, CV, perorangan) | contracts, liability, tax | before any sale |
| LV-02 | Tax registration & obligations for digital products (PPh, PPN, e-invoice) | pricing, invoicing | before any revenue |
| LV-03 | Consumer protection: refund, withdrawal rights, distance-selling disclosure | sale terms | before any sale |
| LV-04 | Personal data protection (UU PDP): lawful basis, consent, breach notification, cross-border processing (Cloudflare) | app + research | before broader data collection |
| LV-05 | Electronic transactions & information (UU ITE): terms, electronic contracts | website/terms | before sale |
| LV-06 | Intellectual property: trademark filing class, copyright recordal, license agreements | brand & IP | before brand investment |
| LV-07 | Platform terms (Cloudflare free tier, Workers' terms; social platforms) | compliance, fair use | before reliance |
| LV-08 | Data processor agreements (Cloudflare DPA) | privacy compliance | before broader use |
| LV-09 | Children's data / safeguarding obligations | excluded scope, future | only if child features proposed |
| LV-10 | Religious content liability / disclaimers | trust & risk | before religious content release |
| LV-11 | Contractor/contributor agreements & IP assignment enforceability | ownership | before external contributors |
| LV-12 | Accessibility obligations (if any public-sector/institutional use) | future | if institutional |

## 4. Consumer protection readiness (pre-sale checklist)

- [ ] Clear product description and what is included.
- [ ] Total price incl. any tax; currency; payment terms.
- [ ] Refund / cancellation policy stated clearly.
- [ ] Contact identity for support and complaints.
- [ ] No deceptive design: no fake scarcity, no pre-ticked options, no hidden costs.
- [ ] Claims match the claims register.
- [ ] Terms of use & privacy notice published.
- [ ] Legal verification items LV-01, LV-02, LV-03 closed.

## 5. Public claims register linkage

See `12-TQ-01` §4 and `16-REG-08`. A public claim may not assert legal compliance, certification or partnership without a recorded record.

## 6. How legal items get resolved

1. Define the question precisely.
2. Use official sources (e.g. official government portals) — record the citation and date as research.
3. If paid advice is needed → `TPL-23` spend approval (budget OPEN, see `09-FE-01`).
4. Record the advice: source, date, scope, limitations.
5. Update the relevant policy/doc; note the change in the decision register if strategic.

## 7. Current state

No legal review performed; no lawyer engaged; no legal conclusions made. All LV items are NOT STARTED. This is a known blocker (`CANONICAL-STATUS.md` §7 B-6).
