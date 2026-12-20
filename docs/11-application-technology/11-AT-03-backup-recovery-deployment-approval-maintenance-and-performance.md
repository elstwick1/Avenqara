# AVENQARA — Backup & Recovery, Deployment Approval, Application Maintenance & Performance

**Document ID:** AVQ-DOC-AT-03 · **Version:** 1.0 · **Status:** Canonical · **Owner:** Application & Technology · **Last reviewed:** 2026-12-20  
**Purpose:** Define backup/restore, deployment approval, maintenance and performance practices for the application portfolio.  
**Scope:** APP-01 (existing learner app) and future applications.  
**Related:** `11-AT-01`, `11-AT-02`, `IMPLEMENTATION_STATUS.md`, `docs/07`, `16-REG-10`  
**Review frequency:** Quarterly · **Change history:** 1.0 — 2026-12-20 initial issue.

## 1. What data exists (APP-01)

| Data | Store | Criticality | Backup method |
|---|---|---|---|
| Learner accounts, sessions, plans, practice records, reviews | Durable Object SQLite (`DB_DO`) | High (user history, personal data) | DO SQLite export / `wrangler` / dashboard export (method to be confirmed and drilled) |
| Content assets, revisions, audit events | same DO storage | High (governance record) | same |
| Code & config | GitHub repo | High | git + GitHub remote |
| Secrets (`ADMIN_PASSWORD`, optional `AI_API_KEY`) | Cloudflare secrets | High | not backed up (re-issuable); record rotation, not values |
| Static assets | repo (`public/`, `dist/`) | Medium | git |

## 2. Backup & recovery policy (proposed — not yet operational)

1. **Method:** export the Durable Object SQLite data on a schedule (e.g. weekly) to an owner-controlled location outside the deployment; store the export date and checksum.
2. **Frequency:** weekly minimum; before any C4/C5 change.
3. **Retention:** 90 days rolling (align with `10-VO-03` §3).
4. **Access:** owner only; export contains personal data → treat as confidential; do not commit exports to the repository.
5. **Restore:** documented procedure; a **non-destructive restore rehearsal** is required before material production reliance (audit F-05).
6. **Objectives (proposed):** RPO ≤ 7 days; RTO ≤ 1 working day.
7. **Verification:** after each backup, confirm the file is readable (size, opens); after restore drill, record time taken and issues.

**STATUS: NOT IMPLEMENTED / NOT DRILLED.** This section is a policy to be executed; until then, risk R-TEC-01 is open (`16-REG-10`).

## 3. Deployment approval procedure (SOP AT-04)

**Reserved approval:** production deployment, migrations, secret changes.

1. Pre-deploy checklist (recorded by technical owner):
   - Change class (C4/C5) and scope.
   - Tests: `npm test`, typecheck, build results recorded.
   - Backup taken (or explicit acceptance of risk with a reason).
   - Rollback plan: previous version reference (Worker version) or revert commit.
   - No unapproved cost (paid API, plan upgrade) introduced by the change.
   - No secret in diff; config diff reviewed.
2. Owner approval recorded (decision register or approval note).
3. Deploy (single change at a time). Watch logs/errors.
4. Smoke test: `curl` health / key pages; verify auth flows unchanged.
5. Record: deployment date, version, operator, result, any incident.
6. If failure: roll back, record incident (`TPL-26`).

**Note on environment / accounts:** The account change requested 2026-12-24 (deploy under the owner's account `promptfoto.id@gmail.com` instead of the legacy `sparkmind-support` account) is a **pending change** requiring: a valid Cloudflare API token for that account, confirmation of the target zone/workers.dev subdomain, a backup taken, and the account change recorded in the decision register (D-021). Do not change DNS or account ownership without approval.

## 4. Maintenance schedule

| Activity | Cadence | Owner |
|---|---|---|
| Dependency review / lockfile updates | quarterly (or after security advisory) | technical owner |
| Secret rotation | annually and on suspicion | owner |
| Access review | quarterly | owner |
| Backup verification | per backup | owner |
| Restore drill | at least once before reliance, then quarterly | owner |
| Smoke test on live (read-only) | monthly | owner |
| Technical debt register review | monthly | technical owner |
| Certificate/domain expiry check (if any) | monthly | owner |

## 5. Performance monitoring (minimal, free only)

- Cloudflare Workers observability is enabled in `wrangler.jsonc` (`observability.enabled: true`); use Workers metrics/logs.
- Track: error rate, request latency, DO storage usage and Durable Object request count (quota/limits), auth failures.
- No paid analytics or APM without approval.
- Alerts: if the free-plan quota is near a limit, record it and plan (precedent: D1 quota caused the DO switch).
- Performance is not a product metric; do not confuse reliability with validation.

## 6. Incident response (application) — quick playbook

| Symptom | Immediate action |
|---|---|
| 5xx spike / Worker error | check deploy diff; roll back to previous version; record incident |
| Data loss / corrupted state | stop writes if possible; restore from latest backup per procedure; record |
| Secret compromise | rotate secret; revoke sessions; review audit events; notify if needed |
| Abuse / rate-limit | inspect logs; tighten limits (after approval); record |
| Admin lockout | use documented bootstrap/secret path; rotate after |

Follow `10-VO-02` SOP-11 (incident management) for the record and corrective action.

## 7. Current application status vs this policy

| Item | State |
|---|---|
| Deployed Worker `avenqara` | Per report (2026-12-19), not re-verified in this pass |
| Automated tests | 45 passing per report |
| Backup | NOT DRILLED |
| Restore | NOT DRILLED |
| Browser QA | NOT STARTED |
| Performance baseline | NOT MEASURED |
