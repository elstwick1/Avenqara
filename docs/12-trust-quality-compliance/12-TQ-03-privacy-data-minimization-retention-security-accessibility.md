# AVENQARA — Privacy Governance, Data Minimisation, Retention & Deletion, Security, Accessibility

**Document ID:** AVQ-DOC-TQ-03 · **Version:** 1.0 · **Status:** Canonical (extends `13-privacy-security-safeguarding-and-compliance.md`) · **Owner:** Trust & Quality · **Last reviewed:** 2026-12-20  
**Purpose:** Define the privacy, data, security and accessibility governance rules and their operational requirements.  
**Scope:** All personal data processing and all public-facing assets. Not legal advice — Indonesian PDP obligations are `PENDING VALIDATION` (`16-REG-10`).  
**Related:** `12-TQ-01`, `10-VO-03`, `11-AT-02`, app privacy routes in `src/server/routes/*`  
**Review frequency:** Annual · **Change history:** 1.0 — 2026-12-20 initial issue.

## 1. Privacy governance principles

1. **Lawful, stated purpose:** collect data only for the purpose the learner understands.
2. **Minimisation:** no name, date of birth, voice recordings, precise location, child data, or public profiles unless a specific approved purpose exists (current: none).
3. **Consent:** explicit, informed, revocable; recorded.
4. **Access & control:** user can export and delete their data.
5. **No re-use for unrelated purposes:** never train models, never sell, never market to learner data without separate consent.
6. **Privacy by design:** default settings are private; no leaderboards; no public sharing.
7. **Children:** excluded from initial scope; any child-directed feature requires separate design, safeguarding and legal review (reserved approval).

## 2. Data inventory (APP-01, per repository)

| Data | Purpose | Basis | Retention |
|---|---|---|---|
| email + password hash | account auth | contract/consent | account lifetime |
| session token hash | login | security | session lifetime |
| onboarding preferences (stage, goal, session length, days/week) | plan | consent | account lifetime |
| practice records (session, duration, optional private note ≤280 chars) | progress | consent | account lifetime |
| review items (schedule/state) | review | consent | account lifetime |
| consent records | proof of consent | legal obligation / accountability | as long as needed |
| guest demo data | trial | consent | 7-day sweep (per report) |
| AI prompts (if enabled) | assistant response | not currently collected | n/a (disabled) |
| audit events (admin) | governance | legitimate interest | retention 5 years (proposed) |

**Not collected (by design):** name, DOB, address, phone, voice, biometrics, precise location, child data, public profile.

## 3. Data minimisation policy

Before adding any field, answer: (a) which stated purpose requires it? (b) what is the minimum version? (c) how is it deleted? No field without a documented purpose. Sensitive categories are excluded by default.

## 4. Retention & deletion

- Account data: retained while active; deletion request → permanent delete (with confirmation); record the deletion request without keeping the deleted content.
- Guest data: swept at 7 days.
- Research data: per `10-VO-03` §3.
- Backups: exports contain personal data → encrypted/limited access, 90-day rolling; a deletion must propagate within the backup retention window (document the policy).
- Consent withdrawal: stop processing; delete where no other lawful basis.
- Retention schedule must be verified against Indonesian PDP law (PENDING).

## 5. Security governance

- Ownership: the Owner is accountable for security; no security team exists.
- Baseline controls: server-side authz, password hashing, session hashing, HttpOnly cookies, secret store, audit trail.
- Access: least privilege; no shared credentials; owner-only for production.
- Vulnerabilities: dependency review quarterly; security advisory response.
- Incident: `10-VO-02` SOP-11.
- Third-party processing (Cloudflare): DPA/terms review pending (`16-REG-10`).
- Security audit: not performed; treat all claims of "secure" as unverified.

## 6. Accessibility governance

- Standard: WCAG 2.1 AA for digital surfaces as the design target (not certified).
- Requirements: keyboard navigation, screen reader labels, contrast, zoom 200%, mobile 320px, RTL/Arabic handling.
- Evidence: accessibility checklist at release; manual QA (browser/screen reader) — currently NOT STARTED.
- No claim of "accessible" or "WCAG compliant" until an audit is recorded.

## 7. Consumer protection readiness

Before any sale: clear product description, total price, refund policy, contact, dispute path, no deceptive design, no misleading claims — reviewed against Indonesian consumer rules (`12-TQ-04`, `16-REG-10`).

## 8. Legal & regulatory verification register

`16-REG-10` tracks items requiring qualified Indonesian legal/tax/privacy advice: business entity, tax (VAT/PPh), consumer law, PDP law, platform terms, Cloudflare terms, director/owner liability. No legal conclusions are provided by this document.

## 9. Current state

Privacy controls implemented per report (export/delete/consent). Privacy impact assessment: NOT DONE. Legal review: NOT DONE. Security audit: NOT DONE. Accessibility QA: NOT STARTED.
