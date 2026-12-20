# Decision Register

**Document ID:** AVQ-DOC-DEC-001 · **Version:** 1.1 · **Status:** Canonical living log · **Owner:** Venture Office · **Last reviewed:** 2026-12-20

| ID | Decision / direction | Status | Evidence / caveat |
|---|---|---|---|
| D-001 | Venture scope: Quran memorization ecosystem, not single app | Working direction | User's stated request and prior planning |
| D-002 | IP-led, digital products, omnichannel, app, membership, B2B | Working direction | Prior strategy; validate demand |
| D-003 | No intensive coaching-first business | Constraint | Protects limited time and operating leverage |
| D-004 | Rp0-first, Cloudflare/BYOK-first | Constraint | No spend without explicit approval |
| D-005 | Adult beginner/restart/busy adult initial research segment | Hypothesis | Validate before locking |
| D-006 | Web/PWA before native app | Proposed | Cost and iteration rationale |
| D-007 | AVENQARA brand name | Candidate / not legally cleared | Official PDKI/WIPO/domain/social checks pending |
| D-008 | Hifz Journey System / Avenqara learning system | Working IP title | Trademark status and pedagogy validation pending |
| D-009 | Digital starter kit as first paid offer | Candidate | Validate problem, content quality, willingness to pay |
| D-010 | AI must not generate Quran text or replace qualified educator review | Safety rule | Core quality requirement |
| D-011 | No audio collection in initial MVP by default | Proposed privacy guardrail | Reassess only with explicit purpose/consent |
| D-012 | Repository initial content is documentation-only | Superseded | Existing full-stack application and deployment are documented in IMPLEMENTATION_STATUS.md |
| D-013 | Existing learner web application is a delivery asset within the wider IP-first venture | Current fact (per implementation report) | Not evidence of market validation or learning efficacy; see repository audit |
| D-014 | SQLite-backed Durable Object is the current data store; D1 is not the deployed database | Current implementation fact | D1 quota was reported full; see wrangler.jsonc and IMPLEMENTATION_STATUS.md |
| D-015 | AVENQARA venture direction is IP-first and evidence-led; app is one delivery surface | Working strategic direction | Asset maturity, rights, learner value and commercial model must be validated |
| D-016 | No new feature expansion until source-of-truth, rights, discovery and trust gates are addressed | Proposed operating gate | Revisit after audit actions and learner evidence |
| D-017 | Canonical documentation architecture: domain folders 00–16 plus `docs/INDEX.md`, `docs/CANONICAL-STATUS.md`, `docs/DOCUMENT-DEPENDENCY-MAP.md`; legacy root docs retained in place | DECISION (implementation of this documentation cycle) | Cross-document consistency validation is in the execution report; no application code changed |
| D-018 | Stage gates G0–G7 defined; current gate position is G0 partial (documents exist, no operating cycle record) | DECISION (operating baseline) | `14-RS-02` |
| D-019 | Register IDs reconciled: REG-01..15; risk register is REG-09; legal register REG-10; brand REG-11; incident/correction REG-12; owner effort REG-13; qualified reviews REG-14; technical debt REG-15 | DECISION (documentation reconciliation) | `INDEX.md`, `DOCUMENT-DEPENDENCY-MAP.md` |
| D-020 | Provider-specific AI defaults in `wrangler.jsonc` (`AI_BASE_URL`/`AI_MODEL` = DeepSeek) conflict with provider-neutral policy; AI is disabled (no key). Pending Owner decision: remove/neutralise provider defaults | OPEN — requires Owner decision | TD-09; no provider has been activated; do not enable any paid provider without approval |
| D-021 | Deploy the existing Worker under the Owner's Cloudflare account `promptfoto.id@gmail.com` instead of the legacy `sparkmind-support` account | DONE (2026-12-20, 07:24 UTC) — `wrangler deploy` to Worker `avenqara` → https://avenqara.promptfoto.workers.dev (Version ID e959dc50-8422-49d4-a905-2632170826d2); workers.dev subdomain `promptfoto` registered | No DNS, no custom domain, no secret changed; `ADMIN_PASSWORD` secret not yet set on the new account; HTTPS handshake still failing at check time (HTTP 200, /api/health ok) — see execution report |
| D-022 | No production deployment, migration, secret change, payment activation, DNS change or account migration is authorised by the documentation assignment | DECISION (constraint reaffirmed) | Reserved approvals in `AVENQARA-VENTURE-GOVERNANCE-AND-DECISION-RIGHTS.md` |

## Decision update format
- ID:
- Decision:
- Status: proposed / validated / locked / rejected
- Date:
- Rationale:
- Evidence:
- Alternatives:
- Risks / dependencies:
- Approval required:
- Review date:
