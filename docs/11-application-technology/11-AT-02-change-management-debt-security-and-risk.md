# AVENQARA — Software Change Management, Technical Debt Register, Security & Privacy Controls, Technical Risk

**Document ID:** AVQ-DOC-AT-02 · **Version:** 1.0 · **Status:** Canonical · **Owner:** Application & Technology · **Last reviewed:** 2026-12-20  
**Purpose:** Govern changes to the existing application and keep its risks visible.  
**Scope:** APP-01 and any future application.  
**Related:** `11-AT-01`, `11-AT-03`, `11-AT-03` §3, `12-TQ-04`, `18-architecture-decision-records-and-change-control.md`  
**Review frequency:** Quarterly · **Change history:** 1.0 — 2026-12-20 initial issue.

## 1. Software change management

### 1.1 Change classes

| Class | Example | Required before merge/deploy |
|---|---|---|
| C1 doc/config-only | README, docs | review (no gate) |
| C2 content/config change | vars, copy, content | owner review; tests unaffected |
| C3 code change, no schema | bug fix, UI | tests + typecheck + build; PR description; approval |
| C4 schema/data change | new table/column, migration | C3 + backup + explicit Owner approval + rollback plan |
| C5 production-affecting | deploy, secret change, DNS, account | C3/C4 + explicit Owner approval + backup + change window |

### 1.2 Change procedure (SOP AT-01)

1. **Request:** problem statement, traced requirement, acceptance criteria.
2. **Assessment:** class (C1–C5), risk (security/privacy/rights), affected assets/apps.
3. **Approval:** Owner for C4/C5; technical owner recommends. Reserved approvals apply.
4. **Implementation:** branch → change → tests added/updated.
5. **Verification:** `npm run typecheck`, `npm test`, `npm run build` (or equivalent). Record results.
6. **Review:** diff review against acceptance criteria.
7. **Backup (C4/C5):** export/backup before change; recorded.
8. **Deploy (if approved):** one change at a time; watch logs; rollback path stated.
9. **Record:** change documented in commit + ADR if decision-relevant.
10. **Post-check:** smoke test; confirm error rate/health.

**Prohibited without explicit approval:** production deploy, migrations, secret changes, account migration, DNS change, payment enablement.

## 2. Technical debt register (living in `16-REG-15`)

Initial known debt/risks from repository audit:

| ID | Item | Area | Impact | Proposed action | Status |
|---|---|---|---|---|---|
| TD-01 | `revokeCurrentSession` may not be awaited → logout race | Auth | Medium | await/confirm revocation | OPEN |
| TD-02 | AI safety is prompt-based, not deterministic enforcement | AI | High if enabled | keep disabled; add output policy if enabled | OPEN |
| TD-03 | Single `primary` Durable Object concentrates throughput/state | Data | Medium | measure before scaling; migration only with evidence | OPEN |
| TD-04 | In-memory/DB fixed-window rate limiter | Security | Low–Med | revisit at scale | OPEN |
| TD-05 | No backup/restore drill for DO SQLite | Ops | High | perform and document drill | OPEN |
| TD-06 | Publish gate checks field presence, not evidence truth | Governance | Medium | evidence link requirement; manual audit | OPEN |
| TD-07 | No browser E2E / screen-reader QA | QA | Medium | manual QA pass | OPEN |
| TD-08 | Interval ladder labelled as heuristic | Product | Low | UI label confirmed | OPEN (informational) |
| TD-09 | Provider-specific AI defaults in `wrangler.jsonc` (DeepSeek) vs provider-neutral policy | Governance | Medium | owner decision D-020 | OPEN |
| TD-10 | `ADMIN_EMAIL` var points to legacy account email (sparkmind.support@gmail.com) | Config | Low | decide before next deploy | OPEN |
| TD-11 | Static landing copy references legacy email in `src/client/pages/public.tsx` | Config | Low | update with owner decision | OPEN |
| TD-12 | Test-only `X-Test-Date` switch depends on `TESTING_MODE` | Security | Low | ensure never set in prod | OPEN (verify) |

## 3. Security controls (baseline — not an audit)

- Server-side `requireUser` / `requireAdmin` on protected routes.
- Passwords: PBKDF2-SHA256 100k iterations (reassess current guidance).
- Session tokens: random opaque, hashed at rest, HttpOnly + SameSite=Lax + Secure cookie.
- Admin bootstrap via Worker secret + var; change password after first login.
- Audit events append-only.
- No secrets in repo (`.dev.vars` gitignored; `.env.example` placeholders only).
- Not done: full threat model, endpoint-by-endpoint authz review, dependency vulnerability scan, rate-limit hardening, security audit (`16-REG-10`).

## 4. Privacy controls (baseline)

- No name/DOB/voice/child data in schema per report.
- Consent records, export, delete (password-confirmed for email accounts).
- Retention sweep for guest demo (7 days per report).
- Not done: privacy impact assessment, retention documentation per table, Indonesian PDP compliance review.

## 5. Technical risk register (summary — rows live in `16-REG-10` under R-TEC)

Quota exhaustion; DO single point; no restore drill; dependency vulnerabilities; provider lock-in; AI misuse; secret leakage; data loss.

## 6. AI-specific controls (policy)

- AI disabled by default (`AI_API_KEY` unset).
- Only allowlisted study-planning tasks; never Quran text, translation, tafsir, tajwid ruling, verdict.
- User-facing limits disclosed in UI.
- If ever enabled: deterministic output policy, abuse tests, privacy review, cost review, monitoring — and explicit Owner approval.
- Provider choice: provider-neutral adapter exists; provider-specific defaults in config are subject to decision D-020.
