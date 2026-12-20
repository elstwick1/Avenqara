# AVENQARA — Business Continuity, Records Retention, Access & Credential Governance, Handover

**Document ID:** AVQ-DOC-VO-03 · **Version:** 1.0 · **Status:** Canonical · **Owner:** Finance & Operations · **Last reviewed:** 2026-12-20  
**Purpose:** Keep the venture able to operate if the owner is unavailable or a system fails; govern records, access and handover.  
**Scope:** All operational resilience. Application-level backup/recovery is in `11-AT-03`.  
**Related:** `10-VO-01`, `10-VO-02`, `11-AT-03`, `12-TQ-04`, `16-REG-10`  
**Review frequency:** Semi-annual · **Change history:** 1.0 — 2026-12-20 initial issue.

## 1. Business continuity plan (lean, owner-led)

### 1.1 What must continue

| Capability | Minimum continuity | If unavailable |
|---|---|---|
| Learner access to the app (if used) | keep deployment alive; if down, users lose history access | incident procedure |
| Source of truth for documents | GitHub repository | restore from latest clone/backup |
| Asset & rights records | registers in repo | same |
| Public content (if any) | can be paused | acceptable; mark pages |
| Support contact (if any product sold) | stated response may slip; inform users | honest notice |
| Payments (none today) | — | — |

### 1.2 Key-person dependency

The venture is owner-led. A **continuity pack** should exist outside the owner's head: repository access recovery (2FA recovery codes stored safely), Cloudflare account recovery, the email account used for accounts, and a one-page summary of where everything lives (`INDEX.md`). This is a **plan** — no continuity pack is recorded as prepared yet. → **OPEN ACTION**.

### 1.3 Scenario playbooks (brief)

| Scenario | First action | Record |
|---|---|---|
| App down / Worker error | check Cloudflare status; inspect logs; roll back last deploy if cause known | incident report |
| Durable Object data loss | restore from latest export/backup (see `11-AT-03`; drill not yet done) | incident + corrective |
| GitHub unavailable | work from local clone; do not force-push | incident |
| Account compromise | rotate secrets; revoke sessions; review audit log | incident |
| Owner unavailable >2 weeks | pause scheduled publications; publish a holding notice if a product is sold | continuity note |

### 1.4 Recovery objectives (proposed, not tested)

- **RPO** (max data loss): daily — only if a backup practice exists; currently **no drill recorded**.
- **RTO** (time to restore): 1 working day target for the application; 1 hour for documents (git clone).

## 2. Backup principles

- Documentation and registers: git history is the backup; repository mirrored on GitHub.
- Application data: covered by `11-AT-03` (Durable Object export); a documented non-destructive restore rehearsal is required before material production reliance.
- Any backup must be tested ("a backup you have not restored is a hope").

## 3. Records Retention Policy (SOP-12)

| Record | Retention | Notes |
|---|---|---|
| Decision register & decisions | permanent | history of reasoning |
| IP asset register & lifecycle history | permanent | asset provenance |
| Rights/permission evidence | duration of use + 3 years | re-check on expiry |
| Review records (religious/editorial) | duration of asset life + 3 years | accountability |
| Research consent records | duration of study + 2 years, then delete | withdrawal honoured immediately |
| Research raw notes | end of study (delete) unless consent covers keeping | minimise |
| Research synthesis (anonymised) | permanent | evidence |
| Financial records (spend/revenue) | 5 years (proposed — verify Indonesian rules) | legal verification pending |
| Incident reports | 5 years | corrective actions |
| Support/complaint records | 2 years after resolution | minimise personal data |
| Backups | 90 days rolling (application data) | if implemented |
| Learner personal data | while account active; delete on request | app policy (`12-TQ-04`) |

**Rules:** never keep more than needed; never keep secrets in documents; a deletion request is honoured and recorded (without retaining the deleted content).

## 4. Access & Credential Governance (SOP-13)

### 4.1 Credential inventory (registry — no secret values stored)

| Credential | Used for | Where stored | Who holds | Rotation | Notes |
|---|---|---|---|---|---|
| GitHub account access | repository | owner's account | Owner | 2FA; recovery codes | — |
| Cloudflare account (current: sparkmind-support deployment; target: promptfoto.id@gmail.com per 2026-12-24 instruction) | Worker deployment | owner's account | Owner | — | account change PENDING, requires token + approval |
| `ADMIN_PASSWORD` (Worker secret) | app admin bootstrap | Cloudflare secret | Owner | rotate after first login | set 2026-12-19 |
| `ADMIN_EMAIL` (var) | bootstrap admin email | `wrangler.jsonc` | — | — | legacy value: sparkmind.support@gmail.com → decide before next deploy |
| `AI_API_KEY` | optional AI provider | not set | — | — | disabled |
| Email account(s) | accounts, support | owner | Owner | 2FA | — |

### 4.2 Rules

1. Secrets only in a secret store (Cloudflare secret / password manager); never in git, docs, prompts, screenshots.
2. One named holder per credential; no shared logins for team members.
3. Rotation: on suspected compromise; when a holder changes; after exposure; at least annually.
4. Production secret changes are reserved approvals (Owner) and require a rollback plan.
5. Access review each quarter: who has access, is it still needed.
6. Never enter payment details without explicit approval.

## 5. Operational Handover (SOP-14)

**Purpose:** Allow another person to continue work without losing context.
**Trigger:** new contributor, delegate or exit.
**Owner:** Owner.
**Steps:** 1) Write a handover note: current priorities, gate position, open blockers, documents to read (`INDEX.md`, `CANONICAL-STATUS.md`), access needed (granted role-scoped, not password-sharing). 2) Confirm the person can open the repo and registers. 3) Confirm authority limits and reserved approvals they do NOT hold. 4) Record date and scope. 5) Revoke access at end.
**Evidence:** handover note in repo; access record.
**Controls:** no delegation of religious review unless the person is qualified; no credential sharing.

## 6. Continuity status (2026-12-20)

- Continuity pack: NOT PREPARED (OPEN).
- Backup/restore drill for the app: NOT DONE (see `11-AT-03`) (OPEN).
- Credential inventory: this document (initial version).
