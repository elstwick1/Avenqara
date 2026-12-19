# AVENQARA — Security, AI & Deployment Audit
**Audit date:** 2026-12-20  
**Target baseline:** `main` at `b404b1e70ae4b81bc3f0c6a24074c60a4b7b7096`  
**Scope:** repository source review, architecture/status reconciliation, AI provider readiness, deployment/account migration plan.  
**Important:** This is a source-level review, not a penetration test, browser QA, or independent production backup/restore verification.

## Executive summary

AVENQARA is a functioning full-stack MVP with a strong set of basic safeguards and documented content boundaries. It is **not yet production-ready for a public religious-learning service**. The AI integration is present but disabled because no DeepSeek key is configured; the provider/model response path has not been live-tested. The Quran curriculum is intentionally placeholder-only pending verified source, license, and qualified review.

## Verified strengths in repository

- React + TypeScript + Vite client, Hono + Zod API, Cloudflare Worker static assets.
- SQLite-backed Durable Object schema with ownership checks, server-side admin guards, account export/delete, consent tracking, and audit events.
- Password hashing uses PBKDF2-SHA256 with per-password salt; session tokens are opaque and only SHA-256 hashes are stored.
- AI key is server-side Worker secret; missing key disables AI instead of breaking core learning features.
- AI system prompt explicitly disallows Quran text/translation, ayah references, tajwid rulings, and religious verdicts.
- Content publishing requires provenance and review metadata; placeholders cannot be published.
- Existing report records 45 automated tests, typechecks, build, and HTTP smoke tests passing. This report is from 2026-12-19 and must be rerun after code changes.

## Findings / gaps

| ID | Priority | Finding | Risk / action |
|---|---|---|---|
| SEC-01 | High | `revokeCurrentSession()` starts SHA-256 + DB update asynchronously without being awaited by logout route. | Logout can return before revocation is durable; make revocation awaited and add a DB-level regression test. |
| AI-01 | High | AI boundary is system-prompt-only; user input is passed directly and provider output is returned without deterministic safety validation. | Prompt injection or model drift could produce religious text/claims. Add conservative request screening, output policy checks, safe fallback/refusal, and tests. These are defense-in-depth, not a guarantee. |
| AI-02 | High | No `AI_API_KEY` secret is configured; DeepSeek request/response behavior, timeout, provider errors, model availability, and output safety are not live verified. | Keep AI disabled until a key is explicitly approved and provider tests are done. Never put key in Git, client code, logs, or prompts. |
| SEC-02 | Medium | Login rate-limit key includes normalized email, which is stored as a key in `rate_limits`. | Avoid persisting raw email in limiter keys; hash/opaque the identifier and add cleanup/retention coverage. |
| SEC-03 | Medium | Logout clears cookie and revocation is best-effort; password change revokes other sessions but keeps current session. | Decide/document session lifecycle and test token revocation, expiry, account disable, password reset/change behavior. |
| SEC-04 | Medium | Fixed-window limiter uses shared SQLite storage; verify concurrent increment behavior and operational limits under Worker/DO contention. | Add stress/abuse tests and monitor 429s/DO latency before public growth. |
| OPS-01 | High | No demonstrated backup/restore drill for the production Durable Object SQLite store. | Establish export/backup, restore rehearsal, retention, RPO/RTO, and incident runbook before collecting meaningful learner data. |
| QA-01 | High | Browser E2E, mobile 320/390px, keyboard-only, screen reader, contrast, and real device QA not completed. | Gate public release on manual + automated browser QA and issue closure. |
| CONTENT-01 | Critical launch blocker | No verified Quran text/source/license/curriculum or qualified educator reviewer. | Keep Quran lessons unpublished; never let AI invent or certify Quran content. Obtain trusted source, licensing, and human religious review first. |
| LEGAL-01 | High launch blocker | Indonesian PDP/PSE, terms/privacy, child safety, brand/trademark/domain clearance not professionally validated. | Legal/privacy review and age/safeguarding policy before marketing or broad public onboarding. |
| DOC-01 | Medium | Architecture docs still describe D1/deferred auth and proposed/not deployed stack, while implementation uses Workers Static Assets + Durable Object SQLite + custom auth. | Update architecture/ADR and PRD traceability so documentation reflects reality. |
| DEP-01 | High | Cloudflare connector is currently authenticated as `sparkmind.support@gmail.com`, not the requested `promptfoto.id@gmail.com`. | Do not deploy or modify production resources under the old account when account migration is requested. Reconnect/authorize the new Cloudflare account, verify ownership/access, then inspect Worker/DO/secret bindings before migration. |

## AI / DeepSeek policy

- Current model config: `AI_MODEL=deepseek-flash`; code comments and status docs record DeepSeek V4.1 Flash-1214 as the current mapped model (verified by prior repo work on 2026-12-19).
- Provider endpoint: `https://api.deepseek.com`; adapter uses OpenAI-compatible `/chat/completions`.
- Current state: AI is unavailable until `AI_API_KEY` is configured. Do not set it or invoke billable inference without explicit approval.
- Initial safe scope should remain study planning, time management, habit support, and reflection—not Quran text, translation, tafsir, ayah lookup, tajwid rulings, fatwa, or recitation verification.
- Prefer deterministic study logic and curated content over agentic complexity. LangChain/LangGraph are not required for the current MVP; introduce only after a real workflow needs tools, retrieval, checkpoints, human review, or durable multi-step state.
- Any future AI answer should be visibly labelled as AI-generated, bounded in length, non-authoritative, and reportable. Model/provider changes require regression tests and safety review.

## Release gates (ordered)

### Gate 0 — Account and secrets
- Reconnect Cloudflare under `promptfoto.id@gmail.com`; confirm account and Worker ownership.
- Export/backup current production state and rehearse restore before any transfer or migration.
- Rotate bootstrap admin password and confirm the intended admin email. Never copy credentials into repository files.
- Check whether the new account has free-tier DO/Workers allowance; no paid plan/billing/resource without approval.

### Gate 1 — Code hardening
- Await session revocation on logout and prove with test.
- Hash email identifiers used in rate-limit keys.
- Add AI request/output safety helpers and provider-contract tests with mocked fetch.
- Add test coverage for provider timeout, 401/402/429/5xx, malformed JSON, empty/oversized output, and missing key.
- Review account deletion/session revocation, admin bootstrap, consent withdrawal, data export, and demo retention.
- Run dependency audit and update only after compatibility + test validation.

### Gate 2 — QA and operations
- Run full test/typecheck/build on the new branch; report exact commands/results and commit SHA.
- Browser E2E for signup/login/onboarding/session/review/export/delete/admin publish gate.
- Mobile, keyboard, screen-reader, focus, contrast, network-failure and loading-state checks.
- Document backup/restore, alerting, privacy-safe logs, incident response, rate-limit behavior, and rollback.

### Gate 3 — Content / legal / controlled release
- Source + license ledger for every religious text and curriculum asset.
- Qualified reviewer approval and revision/versioning before publish.
- Legal/privacy/safeguarding review; test with a small opt-in pilot before broad promotion.
- Payments and memberships remain disabled until business/legal/provider approval.

## Account migration note

Changing the Cloudflare login is **not** the same as changing a Worker’s deployment target. A safe migration may require transferring account ownership or deploying into the new account, recreating bindings/secrets, and separately backing up/restoring Durable Object data. Secret values cannot be read back from Cloudflare; re-enter approved secrets on the destination account. Do not delete the old Worker/DO until the new deployment, data integrity, auth, and rollback path are verified.

## Audit status

- Source review: completed for the files inspected in this pass.
- AI provider live verification: not done; key absent.
- Security penetration test: not done.
- Browser/accessibility QA: not done.
- Backup/restore drill: not done.
- New-account Cloudflare deployment: blocked pending connection/access to `promptfoto.id@gmail.com`.
