# Technology Architecture

## Constraints
Rp0-first, Cloudflare/BYOK-first, no paid resources without explicit approval. Prefer free tiers and open-source tooling, but verify current limits and commercial terms before use. No production deployment, billing activation, domain purchase, or data migration without approval.

## Initial architecture
- Frontend: React + TypeScript + Vite or a similarly lightweight accessible web stack; responsive PWA.
- API: Cloudflare Workers + Hono + Zod validation.
- Database: Cloudflare D1 for user plans, session events, review schedules, and product state.
- Files/media: Cloudflare R2 only when required and available within approved budget; keep sensitive audio off by default.
- Auth: defer until needed; if introduced, assess free-tier, privacy, and lock-in.
- Analytics: privacy-conscious, minimal, consent-based; avoid collecting more than needed.
- Content: verified static source catalog with versioning, source/license metadata, and educator-reviewed authored lessons.
- AI: optional and bounded; BYOK or free-tier only, no secret exposure in client, no Quran text generation, and no unverified religious judgments.

## MVP scope
1. Static educational site and resource delivery.
2. Learner account only when personalization/sync justifies it.
3. Plan builder and local/basic progress.
4. Review calendar and reminders.
5. Content/source ledger.
6. Export and delete controls.
7. Paid-product checkout only after business/legal approval and provider validation.

## Data model (candidate)
- users: minimal account identity and preferences.
- learner_profiles: goals, pace, settings; sensitive fields minimized.
- plans: schedule and target structure.
- sessions: completion, time, learner reflection.
- memorization_units: references to verified source identifiers, not free-form AI Quran text.
- reviews: scheduled items, outcomes, weak-spot markers.
- content_assets: version, source, license, reviewer, release status.
- consent_records: purpose, version, timestamp, withdrawal.
- purchases: provider reference, product, status; avoid storing card details.
- audit_events: admin actions and correction history.

## Security basics
- Server-side authorization on every private resource.
- Input validation and rate limiting.
- Secrets only in server-side bindings; rotate and never commit.
- Least privilege, separate dev/prod environments, backups before production changes.
- Data export/deletion and retention schedule.
- No public learner recordings or sensitive analytics.
- Threat model before launch; dependency review and basic security testing.

## Architecture decision records
Record each material decision with context, options, choice, tradeoffs, status, date, and approval. Do not treat proposed stack as deployed or validated.


## As-built correction (2026-12-20)
The current deployed application uses React/Vite, Cloudflare Workers/Hono, and SQLite-backed Durable Object storage through `DB_DO`/`AvenqaraDB`. D1 is an earlier architecture candidate, not the current deployed database. Authentication and learner workflows exist in the implementation. Refer to `docs/IMPLEMENTATION_STATUS.md` and `docs/07-system-architecture-and-technical-design.md` for the as-built baseline and known deviations. Do not deploy, migrate or alter production resources without backup and explicit approval.
