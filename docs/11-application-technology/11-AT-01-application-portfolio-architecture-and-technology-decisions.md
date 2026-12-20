# AVENQARA — Application Portfolio, Architecture & Technology Decision Framework

**Document ID:** AVQ-DOC-AT-01 · **Version:** 1.0 · **Status:** Canonical (application governance; as-built facts in `IMPLEMENTATION_STATUS.md`) · **Owner:** Application & Technology · **Last reviewed:** 2026-12-20  
**Purpose:** Govern software as delivery infrastructure — separate from venture and product strategy.  
**Scope:** All software applications and internal tools of the venture, including the existing learner web application.  
**Related:** `IMPLEMENTATION_STATUS.md`, `07-system-architecture-and-technical-design.md`, `18-architecture-decision-records-and-change-control.md`, `11-AT-02`  
**Review frequency:** Quarterly · **Change history:** 1.0 — 2026-12-20 initial issue.

## 1. Application portfolio

| App ID | Application | Type | Status | Purpose | Evidence |
|---|---|---|---|---|---|
| APP-01 | Learner web application (`avenqara` Worker: Hono API + React SPA + Durable Object SQLite) | Learner-facing delivery | Implemented; deployed per report | Plan / practice / review / progress / library / privacy; admin content governance | `IMPLEMENTATION_STATUS.md`, `wrangler.jsonc`, `src/` |
| APP-02 | Internal IP/asset registry tool | Internal (proposed) | NOT BUILT | manage registers | docs/registers only; build only if justified |
| APP-03 | Educator/institution workspace | Future hypothesis | NOT BUILT | — | no build commitment |

**Rule:** APP-01 is a delivery asset, not the venture, and not proof of demand. No new feature is admitted without traceability to a validated product requirement or an approved internal capability (`AVENQARA-VENTURE-PRODUCT-APPLICATION-BOUNDARIES.md`).

## 2. As-built architecture (APP-01 — from repository, not re-verified here)

| Layer | As built | Notes |
|---|---|---|
| Frontend | React 18 + Vite SPA (`src/client`), built to `dist/client` | served via Workers static assets with SPA fallback |
| API | Hono on Cloudflare Workers (`src/server/app.ts`, `routes/*`) | `/api/*` run worker first |
| Data | SQLite-backed Durable Object `AvenqaraDB` via binding `DB_DO` (`new_sqlite_classes` migration v1) | single DO instance (`idFromName('primary')`) |
| Auth | PBKDF2-SHA256 (100k), opaque session token hashed (SHA-256), HttpOnly cookie | see `src/server/lib/*` |
| Content governance | content assets + revisions + publish gate + audit events; learner correction reports | publish gate checks fields/status, not evidence truth |
| AI adapter | optional, provider-neutral OpenAI-compatible adapter; disabled without `AI_API_KEY` | **provider-specific defaults exist in `wrangler.jsonc` (DeepSeek) — pending decision D-020** |
| Privacy | consent records, export, delete | per report |
| Tests | Vitest (api + domain), 45 reported | `tests/` |
| Config | `wrangler.jsonc` (`name: avenqara`, DO, assets, vars) | `ADMIN_EMAIL` var points to legacy email → see `10-VO-03` §4 |

Known deviations from earlier design: D1 → Durable Object SQLite (D-014); no KV/R2/triggers; `ADMIN_EMAIL`/admin bootstrap var; UTC "today"; interval ladder is a product heuristic, not validated guidance.

## 3. Technology decision framework

Any technology choice (stack, data store, AI provider, platform) requires:

| Criterion | Question |
|---|---|
| Need | What learner/venture outcome requires it? Trace to product/venture. |
| Cost | Rp0? If not, Owner approval (`TPL-23`). Free-tier limits verified. |
| Vendor / lock-in | Exit path; portability; data ownership. |
| Privacy/security | Data processed? Where? Who sees it? |
| Rights/license | Dependencies' licenses compatible with intended use. |
| Operations | Who maintains it; failure mode; backup. |
| Maintenance | Update burden; technical debt. |
| Reversibility | Can we change later cheaply? |

**Decision record:** an ADR (`18-architecture-decision-records-and-change-control.md`) or existing decision register entry. No technology choice by default fashion.

## 4. Application governance principles

1. Software exists to deliver a product or an approved internal capability.
2. Every feature requires a requirement ID traced to a product/venture need.
3. Security, privacy, accessibility and backup are release criteria, not extras.
4. Production changes require backup + explicit approval (`11-AT-03` §3, `11-AT-03` §4).
5. No secrets in client code.
6. AI is disabled by default; never a religious authority.
7. Data minimization in schema and UI.
8. Technical debt is recorded and prioritised, not ignored.

## 5. Technology inventory constraints (current)

- Platform: Cloudflare Workers (free plan). D1 quota was reported full → DO SQLite used; do not migrate without a decision.
- Hosted-deploy compatibility rules matter if the platform deploy is ever considered (no KV namespace, no triggers).
- No paid APIs (AI key absent).
- Testing: no browser E2E / screen reader QA yet.

## 6. Change triggers

Any new application, new data store, new third-party service, or a change to the deploy topology → decision memo + ADR + owner approval.
