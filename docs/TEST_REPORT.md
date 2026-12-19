# AVENQARA — Test Report (2026-12-19)

## Automated (run in sandbox)

| Check | Command | Result |
|---|---|---|
| Server typecheck | `npx tsc --noEmit -p tsconfig.json` | PASS — 0 errors |
| Client typecheck | `npx tsc --noEmit -p tsconfig.client.json` | PASS — 0 errors |
| Production build | `npm run build` (vite) | PASS — `dist/client` 257 kB JS / 14 kB CSS, 40 modules |
| Unit + integration tests | `npm test` (vitest) | **45/45 PASS** (2 files, ~1.9s) |

Test files: `tests/domain.test.ts` (12), `tests/api.test.ts` (33). API tests run the real Hono app against in-memory SQLite via a node:sqlite adapter that mimics the Durable Object SqlStorage API (`tests/helpers/harness.ts`).

### Coverage highlights (api.test.ts)
- Auth: register/login/logout/me, duplicate email 409, weak password 422, invalid email 422, wrong password 401, session cookie, logout revokes, demo mode isolation.
- Private endpoints 401 without session; admin endpoints 403 for learner.
- Onboarding: consent required, day validation (empty/duplicate), plan creation, starter unit, consent record.
- Plan: task materialized only on planned days (idempotent), pause/resume, paused blocks new sessions, invalid intervals 422.
- Sessions: creates review card at +interval, completes today's task, stats update, note sanitized.
- Review: not due before due date, due on date, complete advances interval (1→3) & next due date, reschedule (+2), invalid reschedule 422, archive, 404 unknown.
- Tenancy: cross-user read/write denied (reviews, units, sessions, reports, admin).
- Content: public library only published guides, placeholder 404, provenance fields present, no scripture regex.
- Lessons: start/complete progress per-user, unpublished 404.
- Privacy: export excludes password hashes/token hashes; delete requires password and removes data; consent revoke.
- AI: unavailable without key → 503 `ai_unavailable`.
- Admin: publish gate blocks missing provenance; placeholder cannot publish; `educator_reviewed` required when flagged; version increments; revisions recorded; report workflow + audit; user list never leaks secrets; self-lockout 409; disabling revokes sessions and blocks login.
- Security: mismatched Origin rejected 403 `origin_mismatch`; consistent 404 error envelope.

## Live deployment verification (HTTP, via curl)

- `GET /` → 200 (SPA HTML)
- `GET /api/health` → 200 `{"ok":true,"name":"AVENQARA","env":"production"}`
- `GET /api/content` → 200 (5 published guides)
- `GET /metode` (deep link) → 200 (SPA fallback)
- `GET /api/admin/overview` unauthenticated → 401
- `POST /api/auth/demo` → 201 guest user; `GET /api/me/overview` with cookie → 200
- `POST /api/auth/login` with bootstrap admin → 200 role=admin; `GET /api/admin/overview` → 200; `/api/admin/content` → 200

## NOT verified (manual QA pending)

Browser-level E2E (no browser in sandbox), mobile 390/320 px visual check, keyboard/screen-reader pass, contrast audit, RTL (Indonesian-only UI in this version), Lighthouse.

### Manual checklist
1. Home → "Susun rencana" → onboarding → save → dashboard shows today's task.
2. Complete a session → murajaah gets 1 card due +1 day; reschedule/complete/archive work.
3. Plan: pause → resumes; edit intervals; units add/archive.
4. Settings: export JSON downloads; delete account with correct password; consent revoke.
5. Admin: create guide → publish blocked without provenance → fill → publish → appears in Pustaka; report from library → admin queue → resolve → audit shows.
6. Responsive 320px: no horizontal scroll; focus visible; dialog Esc closes.
