# AVENQARA — Traceability Matrix (MVP v0.2.0)

| Venture objective (docs) | Product capability | PRD req | Implementation | Test |
|---|---|---|---|---|
| Structured learning method / plan (00 §3) | Onboarding + deterministic weekly plan | FR-01, FR-02 | `routes/learner.ts` PUT /api/me/profile, PATCH /api/me/plan; `shared/domain.ts` | api: onboarding*, plan*; domain: planning |
| Practice habit, completion ≠ verification (06 §6) | Session record with explicit completion | FR-03 | POST /api/me/sessions | api: sessions* |
| Explainable review (06 §6) | Transparent interval ladder | FR-04 | `nextReviewDue` / `initialReviewDue`; review routes | domain: review cadence; api: review* |
| Progress without false mastery (06 FR-05) | Habit stats only | FR-05 | `computeStats`; ProgressPage copy | api: export/stats; UI copy |
| Source registry / provenance (06 FR-06) | content_assets metadata + revisions | FR-06 | schema `content_assets`, `content_revisions`; admin PATCH | api: admin content |
| Publication requires reviewer + state (FR-07) | Publish gate | FR-07 | `validatePublishable` in `routes/admin.ts` | api: cannot publish*, educator_reviewed |
| Export / delete (FR-08) | JSON export + permanent delete | FR-08 | GET /api/me/data/export, POST /api/me/data/delete | api: privacy* |
| Server-side ownership (FR-09) | requireUser + userId-scoped queries | FR-09 | `lib/authz.ts`, all repo queries | api: tenancy, auth |
| Reminders opt-in (FR-10) | NOT IMPLEMENTED (no email) | FR-10 | — | — |
| Privacy minimization (13) | No name/DOB/voice/child data; consent records | NFR | schema; onboarding; privacy page | api: consent |
| Content integrity (13, §7 prompt) | No scripture; placeholders; AI uses. blocked | — | seed.ts; AI system prompt; fence in UI | api: content, AI |
| Design system (10) | Editorial tokens + accessible components | NFR | `src/client/styles.css`, `lib/ui.tsx` | manual |
| Auth & RBAC (07) | PBKDF2 + opaque session + admin guard | NFR | `lib/crypto.ts`, `lib/session.ts`, `routes/admin.ts` | api: auth, admin |
| AI BYOK adapter (§5 prompt) | Provider-isolated adapter, secret-only key | — | `lib/ai.ts`, `routes/ai.ts` | api: AI 503 |
| Audit trail (13) | `audit_events` append-only API | NFR | `lib/http.ts logAudit` | api: admin audit |
