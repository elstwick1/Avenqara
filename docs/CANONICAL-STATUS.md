# AVENQARA — Canonical Current Status

**Document ID:** AVQ-DOC-IDX-002 · **Version:** 1.0 · **Status:** Canonical status page · **Owner:** Venture Office · **Last reviewed:** 2026-12-20  
**Precedence:** This page is the single current-state truth. Evidence is cited; dated snapshots are not re-verified here.

## 1. How to read this page

Every row carries an evidence label (§3 of `INDEX.md`). Nothing on this page is a claim of validation, ownership, clearance, approval or revenue unless a dated record is cited.

## 2. Venture-level state

| Area | State | Label | Evidence |
|---|---|---|---|
| Venture direction | Quran memorization & learning venture; IP-first, evidence-led | DECISION (working direction D-001, D-015) | `decision-register.md` |
| Venture/product/application separation | Governing architecture | DECISION | `AVENQARA-VENTURE-PRODUCT-APPLICATION-BOUNDARIES.md` |
| Venture Master Charter | v1.2, working charter | FACT | `00-venture-master-charter.md` |
| Governance & decision rights baseline | v1.0 operating policy | FACT (documented) | `AVENQARA-VENTURE-GOVERNANCE-AND-DECISION-RIGHTS.md` |
| Operating cadence executed | No recorded operating cycles | PENDING VALIDATION | `16-REG-*` registers are empty |
| Segment selection | Adult beginner / restarter / busy adult = hypothesis | HYPOTHESIS (D-005) | `00-venture-master-charter.md` §7 |
| Market demand | No primary evidence collected | UNVERIFIED | audit F-09 |
| Revenue | None | FACT (no revenue record exists) | `16-REG-07` empty |
| Spend | Rp0 policy | DECISION (D-004) | `AVENQARA-FINANCE-AND-UNIT-ECONOMICS-CONTROL.md` |

## 3. Learning IP state

| Area | State | Label | Evidence |
|---|---|---|---|
| Learning Framework v0.1 (AVQ-LRN-001) | Designed; not validated | PENDING VALIDATION | `AVENQARA-LEARNING-FRAMEWORK-v0.1.md` |
| Qualified Quran educator review | None engaged, none recorded | UNVERIFIED / BLOCKED | audit F-03 |
| Verified Quran curriculum | Not available; practical slots are placeholders blocked from publication | BLOCKED | `IMPLEMENTATION_STATUS.md` §3 |
| General study-skills library | Five guides reported published; editorial review only (not educator review) | OBSERVATION (per implementation report) | `IMPLEMENTATION_STATUS.md` §3; item-level audit pending |
| Learning outcome / efficacy | Not measured | UNVERIFIED | — |
| Originality / IP claim on framework | Not established; no clearance | UNVERIFIED | `02-ip-portfolio/02-IP-04` |

## 4. Product state

| Area | State | Label | Evidence |
|---|---|---|---|
| First paid offer (Start/Restart Hifz Kit etc.) | Candidate only; not authored, reviewed, priced or validated | PROPOSAL (D-009) | `05-product-portfolio/*` |
| Product portfolio register | Initial candidates recorded | FACT (register) | `16-registers-and-ledgers/16-REG-05-product-opportunity-register.md` |
| Pricing / willingness to pay | No evidence | UNVERIFIED | — |
| Payments | Not enabled | FACT | `IMPLEMENTATION_STATUS.md` |

## 5. Application state (existing learner web application)

| Area | State | Label | Evidence |
|---|---|---|---|
| Codebase | Hono Worker API + React/Vite SPA in `src/`, `wrangler.jsonc` | FACT (repository) | repo |
| Data store | SQLite-backed Durable Object `AvenqaraDB` (binding `DB_DO`); D1 not used | FACT (D-014) | `wrangler.jsonc` |
| Deployment | Worker `avenqara` deployed to Owner account `promptfoto.id@gmail.com` on 2026-12-20 → `https://avenqara.promptfoto.workers.dev` (Version `e959dc50-8422-49d4-a905-2632170826d2`); legacy `avenqara.sparkmind-support.workers.dev` is the previous account's deployment | OBSERVATION (deploy output; HTTP /api/health OK; HTTPS handshake failure at check time) | `wrangler deploy` output; `decision-register.md` D-021 |
| Automated tests | 45 Vitest tests reported passing (2026-12-19) | OBSERVATION (historical) | `TEST_REPORT.md` |
| Browser / screen-reader / mobile QA | Not started | PENDING VALIDATION | `TEST_REPORT.md` |
| Backup / restore drill | Not performed | BLOCKED (before material production reliance) | audit F-05 |
| AI assistant | Implemented, disabled (no API key) | OBSERVATION | `IMPLEMENTATION_STATUS.md` |
| Feature expansion | Frozen pending gates | DECISION (D-016) | `decision-register.md` |

## 6. Trust, legal, brand state

| Area | State | Label | Evidence |
|---|---|---|---|
| Brand name clearance (trademark/domain/social) | Not performed | UNVERIFIED (D-007) | `04-brand-strategy-and-governance.md` |
| Indonesian legal / privacy / consumer review | Not performed | UNVERIFIED | `12-TQ-04` |
| Data privacy controls in app | Implemented per report (export/delete/consent) | OBSERVATION | `IMPLEMENTATION_STATUS.md` |
| Security audit | Not performed | UNVERIFIED | audit F-06 |
| Public claims register | Empty | FACT | `16-REG-08` |

## 7. Active blockers (must clear before dependent work)

| # | Blocker | Blocks |
|---|---|---|
| B-1 | No qualified Quran educator/reviewer engaged | Any religious/Quran content release (G3, G5) |
| B-2 | No verified Quran source + license | Curriculum publication |
| B-3 | No learner/educator discovery evidence | Segment choice, product scope, pricing (G2) |
| B-4 | Rights/provenance evidence incomplete for existing content | Commercial release of content (G1, G5) |
| B-5 | No backup/restore drill or security review on the app | Broader production reliance |
| B-6 | Legal/consumer/privacy review not done | Payment collection, broad distribution |
| B-7 | Brand clearance not done | Public brand investment |

## 8. Claim boundaries (until evidence changes)

Do not claim: validated learning efficacy, educator approval, verified Quran curriculum, recitation assessment, trademark clearance, legal compliance, market validation, revenue, institutional readiness, or that planned capabilities are operating.

## 9. Update rule

Update this page when: a stage gate decision is recorded, a blocker is cleared, a production change is approved and deployed, or a dated evidence record changes a row. Every change requires a change-history row.
