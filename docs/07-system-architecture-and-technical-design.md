# System Architecture and Technical Design
**Status:** As-built baseline with proposed future architecture · implementation is deployed; future changes require approval

## 1. Architecture principles
Minimize services and personal data; use deterministic learning logic; separate content from code; maintain source provenance; protect secrets; keep vendor lock-in low; make costs visible; design for deletion/export; no AI authority over Quran text or religious correctness.

## 2. Logical components
- Web client (as built): React + TypeScript + Vite SPA.
- Edge API (as built): Cloudflare Workers with Hono and Zod.
- Data (as built): SQLite-backed Cloudflare Durable Object `AvenqaraDB` via `DB_DO`. D1 was the original candidate but was unavailable under the account quota at implementation time. Reassess only against measured workload, recovery requirements, and approved cost.
- Static assets: static hosting first; R2 only if storage needs justify it and budget is approved.
- Authentication: defer until sync or protected features require it; compare options and current terms before choosing.
- Content registry: reviewed content metadata, canonical source IDs, version, license, reviewer, publication state.
- Analytics: minimal first-party events, consent and retention limits.
- AI: excluded from MVP core; later optional assistive features only after risk assessment and BYOK/cost approval.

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


## 11. As-built implementation reference
See `docs/IMPLEMENTATION_STATUS.md`, `docs/TEST_REPORT.md`, and `docs/TRACEABILITY.md` for the reported implementation, tests, and known gaps. This architecture document must not be read as evidence that all future logical components are implemented. The current single named Durable Object is an early-stage trade-off; backup/restore and scale behavior remain open risks.
