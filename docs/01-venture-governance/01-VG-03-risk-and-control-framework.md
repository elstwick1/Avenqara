# AVENQARA — Risk & Control Framework

**Document ID:** AVQ-DOC-VG-03 · **Version:** 1.0 · **Status:** Canonical · **Owner:** Venture Office · **Last reviewed:** 2026-12-20  
**Purpose:** Define how venture risk is identified, rated, controlled, monitored and escalated.  
**Scope:** All risks across venture, IP, religious content, privacy, security, legal, financial, operational, reputational and technical domains.  
**Related:** `16-REG-09` (risk register), `12-TQ-*`, `11-AT-03`, `15-risk-register-and-contingency-plans.md`, `TPL-25`  
**Review frequency:** Monthly scan; quarterly full review · **Change history:** 1.0 — 2026-12-20 initial issue.

## 1. Risk categories

| Code | Category | Examples |
|---|---|---|
| R-REL | Religious integrity | incorrect verse reference, tajwid ruling, unsupported verdict, unqualified review |
| R-IP | Rights & IP | unlicensed content, unproven authorship, trademark conflict, contributor dispute |
| R-PRV | Privacy | unnecessary data, breach, misuse of learner data, child data exposure |
| R-SEC | Security | credential compromise, auth flaw, abuse, dependency vulnerability |
| R-LEG | Legal/regulatory | consumer, tax, PDP, platform policy, contract terms |
| R-FIN | Financial | unapproved spend, hidden cost, refund exposure, billing surprise |
| R-OPS | Operational | single-person dependency, lost records, missed review, no backup |
| R-REP | Reputation | overstated claims, misleading content, community conflict |
| R-LRN | Learning validity | method not effective, harm via shame/pressure, false mastery signals |
| R-TEC | Technical | data store limits, availability, data loss, lock-in, technical debt |

## 2. Rating method

- **Likelihood:** 1 rare · 2 unlikely · 3 possible · 4 likely · 5 almost certain
- **Impact:** 1 minor · 2 moderate · 3 significant · 4 severe · 5 critical (for R-REL/R-PRV, impact 5 = any publication/breach of wrong religious content or personal data)
- **Score** = L × I. 1–4 low · 5–9 medium · 10–14 high · 15–25 critical.
- **Tolerance:** CRITICAL and HIGH require an owner-approved treatment plan before dependent work proceeds.

## 3. Control types (in order of preference)

1. **Prevent** — gate, checklist, rights record, qualified review, approval.
2. **Detect** — register review, audit log, correction report, monitoring.
3. **Correct** — incident procedure, takedown, rollback, restore.
4. **Accept** — only with a recorded decision and review date.

## 4. Control catalogue (mapped to existing controls)

| Risk | Primary control | Where |
|---|---|---|
| R-REL | Qualified review of exact version; placeholders blocked from publish | `12-TQ-02`, `src/server/routes/admin.ts` publish gate |
| R-IP | Provenance + rights clearance before release; register row | `02-IP-03` |
| R-PRV | Data minimization, export/delete, consent records | `12-TQ-03`, app privacy routes |
| R-SEC | Authz checks, session hashing, secret handling, no secrets in repo | `12-TQ-03` §5, `10-VO-03` |
| R-LEG | Legal verification register; no legal claims | `16-REG-10` |
| R-FIN | Spend approval, Rp0 policy, ledgers | `09-FE-01` |
| R-OPS | Continuity plan, records retention, cadence | `10-VO-03`, `10-VO-01` |
| R-REP | Claims register, correction procedure | `12-TQ-01`, `16-REG-08` |
| R-LRN | Honest metric definitions, limited claims, learner tests | `13-PM-01`, `03-LIS-03` |
| R-TEC | Backups, restore drill (open), debt register | `11-AT-03` |

## 5. Register discipline

Every risk row in `16-REG-09` must have: ID, category, description, L, I, score, status, control, owner, residual score, review date, linked evidence. Empty control or owner = not an acceptable risk.

## 6. Escalation triggers

- Any R-REL or R-PRV score ≥ 10 → stop affected release, incident procedure.
- Any unapproved spend or credential exposure → stop, contain, incident record.
- Any legal claim or regulator contact → pause affected distribution, seek qualified advice.

## 7. Key risk principles

- Risk of **omission** counts (e.g. publishing without review is a risk even if nothing failed yet).
- LOW exposure is not evidence of a good control (reporting bias).
- A control that exists only as text in a document is not implemented — record where/when it was executed.
- Risk acceptance is a dated, owned decision, not silence.

## 8. Review cycle

Monthly: scan for new/changed risks and update scores. Quarterly: full review, test of top-3 controls, and reporting into the Quarterly Portfolio Review.
