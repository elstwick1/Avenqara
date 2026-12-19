# System Architecture and Technical Design
**Status:** Implemented MVP architecture · **Deployed to Cloudflare Workers; production-readiness gates remain open**

## 1. Architecture principles
Minimize services and personal data; use deterministic learning logic; separate content from code; maintain source provenance; protect secrets; keep vendor lock-in low; make costs visible; design for deletion/export; no AI authority over Quran text or religious correctness.

## 2. Logical components
- Web/PWA client: React + TypeScript + Vite; Workers Static Assets SPA deployed.
- Edge API: Cloudflare Worker with Hono and Zod, routing `/api/*` to the Durable Object service.
- Data: SQLite-backed Cloudflare Durable Object (`AvenqaraDB`, binding `DB_DO`). D1 was the preferred initial design but account quota was already at 10/10; DO uses compatible SQLite schema. Revisit D1 only when capacity and migration safeguards justify it.
- Static assets: static hosting first; R2 only if storage needs justify it and budget is approved.
- Authentication: implemented custom email/password auth with PBKDF2-SHA256 and opaque server-side sessions; review security, recovery and legal/privacy implications before public launch.
- Content registry: reviewed content metadata, canonical source IDs, version, license, reviewer, publication state.
- Analytics: minimal first-party events, consent and retention limits.
- AI: optional provider-neutral server-side adapter with configurable chat-completions endpoint; vendor, model, orchestration and hosting are not selected. Endpoint/model/key unset; disabled until separate stack decision and approval. Study-planning scope only; provider live tests/output validation pending.

## 3. Context and trust boundaries
Client is untrusted. All private reads/writes pass through authenticated API and ownership checks. Admin content publishing is separate from learner access. External Quran sources are dependencies with independent licensing and availability. No client-side API secrets.

## 4. Candidate data entities
users; learner_profiles; learning_plans; plan_items; practice_sessions; review_items; content_assets; source_references; consent_records; export_requests; deletion_requests; audit_events. Keep schema minimal and avoid collecting voice, biometrics, exact location, or sensitive religious profiling.

## 5. API resource outline
GET/POST /plans; PATCH /plans/:id; POST /sessions; GET /reviews/due; POST /reviews/:id/result; GET /progress; GET /content; POST /privacy/export; POST /privacy/delete. Every route requires schema validation, authorization, rate limits, and audit where appropriate. Final endpoint contracts belong in the approved technical specification.

## 6. Security and resilience
Separate dev/staging/prod; least-privilege bindings; encrypted transport; secrets managed by platform; dependency pinning and vulnerability review; backup/restore drill; migration rollback plan; abuse/rate-limit controls; monitoring without sensitive payloads; incident response.

## 7. Cloudflare candidate stack
Workers, D1, Pages or Workers static assets, and optionally R2. Verify current free-tier quotas, commercial terms, regional behavior, data processing terms, and limits at decision time. Rp0-first does not mean assuming unlimited free usage.

## 8. Architecture decision records
For each decision record ID, date, context, options, chosen option, rationale, trade-offs, cost, privacy impact, approval, and revisit trigger.

## 9. Deferred architecture
No vector database, agent framework, voice transcription, generative Quran content, payment system, multi-tenant institution portal, or native mobile app until a validated use case justifies it.

## 10. Production boundary
No deploy, DNS changes, billing activation, data migration, destructive migration, or production data modification without backup and explicit approval.
