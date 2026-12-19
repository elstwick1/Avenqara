# AVENQARA — Implementation Status & Decisions

**Version:** 0.2.0 MVP baseline (2026-12-19) · **Main baseline SHA:** `b404b1e70ae4b81bc3f0c6a24074c60a4b7b7096` · **Deployed:** Worker `avenqara` on Cloudflare (`https://avenqara.sparkmind-support.workers.dev`) · **Current audit branch:** `audit-hardening-2026-12-20`

## 1. What was built

A full-stack learner product (not a landing page) implementing the P0 scope from `docs/06-prd-product-requirements.md`:

- **Public site:** home, method, library, pricing/offers (payment disabled), FAQ, help (mailto-only, no server send), privacy policy, terms, learning-safety page.
- **Auth:** email+password accounts (PBKDF2-SHA256, 100k iterations, server-side opaque session tokens via HttpOnly/SameSite=Lax/Secure cookie), guest demo mode (7-day retention sweep), logout, change password, admin bootstrap from secret.
- **Onboarding:** stage, goal, session length, days per week, explicit consent record — minimal data only.
- **Dashboard / plan:** deterministic weekly cadence, pause/resume, editable intervals (from the allowed set), daily review limit, learner-owned units.
- **Practice:** session recording (steps, duration, private note ≤ 280 chars), explicit completion, activity ≠ recitation verification.
- **Murajaah:** automatic card per new session, transparent interval ladder (default 1→3→7→14 days, configurable), complete (advance level) / reschedule (1,2,3,7 days) / archive.
- **Progress:** sessions, active days (28d), weekly buckets, review completion, session history — labelled as habit metrics, not mastery.
- **Settings/privacy:** consent records + revoke, JSON export (no password hashes/tokens), permanent delete (password-confirmed for email accounts), optional AI assistant, own reports list.
- **Admin (role-gated server-side):** overview aggregates, content CRUD with versioned revision snapshots + audit trail, **publish gate** (source note, license, reviewer, review date; `educator_reviewed` required when flagged; placeholders can never publish), correction report queue, users & roles (no self-lockout, disabling revokes sessions), audit log.
- **AI adapter (BYOK, optional):** OpenAI-compatible server-side adapter; key only in Worker secret `AI_API_KEY`; study-planning scope only with explicit anti-scripture/anti-fatwa system prompt; returns 503 gracefully when unconfigured.

## 2. Architecture deviation (documented, deliberate)

`docs/07` names **Cloudflare D1**. On this account the free-plan quota was **full (10/10 databases)** and `wrangler d1 create` failed. Solution: one **SQLite-backed Durable Object** (`AvenqaraDB`) holding the same relational schema (identical SQL dialect, strong consistency, Workers free plan, no extra resource count). Rationale and migration path back to D1 are identical — the schema file `src/server/db/schema.sql` is plain SQLite and `src/server/db/sql.ts` abstracts the driver.

Other deviations:
- `KvNamespace`/triggers not used (hosted-deploy incompatible anyway); no R2 (no file storage needed).
- Admin bootstrap uses Worker secret `ADMIN_PASSWORD` + `ADMIN_EMAIL` var (one-time, only if no admin exists). **Rotate the password after first login** via Settings → change password.
- "Today" is a **UTC** calendar date (surfaced in UI); `X-Test-Date` override works only when `TESTING_MODE=1` (never set in production).
- AI model: verified 2026-12-19 against official DeepSeek docs — `deepseek-flash` is served by DeepSeek-V4.1-Flash-1214, `deepseek-v4-pro` is V4-Pro-0813. Default `AI_MODEL=deepseek-flash`. **No AI_API_KEY secret has been set** → AI currently disabled (503), rest of product fully works.

## 3. Content integrity

- No Quran text, translation, ayah references, tajwid rulings or religious verdicts exist in the repository or database.
- Published library items are **general study-skills guides**, `reviewStatus = editorial_reviewed` (internal editorial, **not** educator-reviewed), `requiresEducatorReview = false`.
- Curriculum slots are `placeholder` (draft / in_review, `pending_source_verification`) and can never be published by the admin gate.
- Corrections workflow: learner report → admin queue → status + resolution note → audit event.

## 4. Status table

| Area | Status |
|---|---|
| Repo audit (README + 31 docs) | COMPLETED AND VERIFIED |
| Full-stack API + Durable Object SQLite | COMPLETED AND VERIFIED |
| React SPA + design system | COMPLETED AND VERIFIED (build + live HTTP) |
| Automated tests (45) | COMPLETED AND VERIFIED (`npm test`) |
| Typecheck (server + client) | COMPLETED AND VERIFIED |
| Build | COMPLETED AND VERIFIED (`dist/client`) |
| Cloudflare deploy (Worker + assets + DO + secret) | COMPLETED AND VERIFIED |
| Admin bootstrap + RBAC live check | COMPLETED AND VERIFIED |
| GitHub push / PR | COMPLETED (see final report for SHA/PR URL) |
| AI assistant (provider-neutral adapter) | IMPLEMENTED, NOT YET VERIFIED (no key) |
| Browser E2E / screen-reader QA | NOT STARTED (manual checklist in docs/TEST_REPORT.md) |
| Verified Quran curriculum | BLOCKED — requires verified source + license + qualified educator reviewer |
| Payments / membership | NOT STARTED — explicitly out of scope (payment disabled) |
| Email/reminders | NOT STARTED |
| Family/educator/institution accounts | NOT STARTED |

## 5. Cloudflare resources

- Worker `avenqara` (+ static assets `dist/client` via `assets`), route `avenqara.sparkmind-support.workers.dev`
- Durable Object class `AvenqaraDB` (new_sqlite_classes, migration tag `v1`), binding `DB_DO`
- Secret: `ADMIN_PASSWORD` (set 2026-12-19). `AI_API_KEY` not set.
- Probe worker `avenqara-do-probe` (throwaway probe for DO sqlite availability) — can be deleted: `wrangler delete avenqara-do-probe`.
- No D1 database created (quota full), no KV, no R2.

## 6. Known limitations / blockers

1. **No verified Quran source/license/curriculum** — cannot publish real religious content; curriculum slots remain placeholders.
2. **No qualified educator reviewer** engaged — `educator_reviewed` cannot honestly be asserted.
3. Manual/browser QA not run (no browser in sandbox; HTTP-level smoke + 45 automated tests done).
4. In-memory rate limiter is DB-backed per-IP/per-user fixed window (good enough for launch, revisit for scale).
5. Admin bootstrap email is in `wrangler.jsonc` vars (not secret); password is a secret.
6. Brand clearance (PDKI/WIPO/domain) not done; Indonesian legal review (PDP/PSE) not done — see `docs/13`.
7. No backup/restore drill for the DO SQLite store (Durable Object storage backup via `wrangler`/dashboard export) — document before heavy production use.

## 7. Next actions

1. Rotate admin password (first login) and optionally set `AI_API_KEY` (`wrangler secret put AI_API_KEY --name avenqara`).
2. Delete probe worker `avenqara-do-probe`.
3. Human browser QA pass (docs/TEST_REPORT.md checklist), mobile 320px / keyboard.
4. Engage qualified educator + verify source/license for curriculum; then publish via admin with full provenance.
5. Legal/privacy review (Indonesia) and brand clearance before any public marketing.
6. Optional: migrate DO SQLite → D1 when account quota allows (schema already compatible).


## 8. Security / AI audit branch update (2026-12-20)

See [Security, AI, and Deployment Audit](SECURITY_AI_DEPLOYMENT_AUDIT_2026-12-20.md) for source-level findings and release gates.

Changes on `audit-hardening-2026-12-20`:
- Logout now awaits database session revocation before returning success; test added to assert persisted `revoked_at`.
- AI route now blocks a conservative set of scripture/authority requests before provider invocation; pure helper tests cover restricted and ordinary memorization-planning questions.
- Architecture docs and README project-status statement updated to distinguish deployed MVP from unvalidated release readiness.

**Verification status:** Existing 45-test/typecheck/build report applies to the pre-audit baseline only. New tests and code changes have not yet been run locally/CI; do not claim the branch is verified until typecheck, build, and full tests pass. AI provider is still disabled without approved key. No production deploy performed from this branch.
