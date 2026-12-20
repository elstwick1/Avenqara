# AVENQARA — Repository & IP-First Direction Audit

**Audit date:** 2026-12-20  
**Repository:** `elstwick1/Avenqara`  
**Audited ref:** `main` (post-merge ecosystem charter baseline)  
**Audit type:** Documentation consistency, venture/IP architecture, implementation-status reconciliation, selected static code review  
**Status:** Initial audit; not a penetration test, legal opinion, religious review, full source-code review, live production inspection, or independent reproduction of the prior test report.

## 1. Executive verdict

AVENQARA has two real foundations: (1) a substantial existing learner web application and (2) a first venture/IP architecture charter with a draft learning framework. It is not accurate to describe the repository as documentation-only or the product as merely proposed. Conversely, it is not accurate to describe AVENQARA as a validated learning system, verified Quran curriculum, legally protected brand, commercially validated venture, or production-ready institution platform.

**Recommended direction: IP-first, evidence-led, product-enabled venture.** The venture's durable value should be built from original learning design, rights-cleared content packages, educator-reviewed instructional assets, a governed content-production system, validated learner workflows, software implementation, and repeatable distribution. The app is one delivery channel—not the venture's definition.

The immediate priority is not adding more app features. It is to reconcile the source of truth, establish an auditable asset register, conduct learner/educator discovery, resolve rights and review governance, and validate one original first offer.

## 2. Evidence basis and audit limits

Reviewed on GitHub `main`:
- README and IP-first ecosystem charter.
- Learning Framework v0.1.
- Venture charter and operating model.
- Market research, business model, brand, portfolio and offer architecture.
- PRD, architecture, data/API, learning science, UX, editorial/distribution, support, privacy/security, metrics, risk, and roadmap documents.
- Implementation status, test report, traceability matrix, and decision register.
- `package.json`, `wrangler.jsonc`, `src/server/index.ts`, SQLite schema, authz/session/crypto helpers, admin content publication routes, and AI adapter.

The test report records 45/45 Vitest tests, typecheck/build success and HTTP smoke checks dated 2026-12-19. This audit did not independently rerun those commands or verify current live infrastructure. Those results are historical project evidence, not a fresh audit pass.

## 3. Current-state truth table

| Area | Current evidence | Audit classification |
|---|---|---|
| Venture/IP architecture | IP-first ecosystem charter merged to main | Created / documented |
| Learning framework | AVQ-LRN-001 v0.1 | Designed; not validated or educator-reviewed |
| Learner web application | React/Vite SPA + Hono API + SQLite-backed Durable Object in repo | Implemented; prior tests and deployment are documented |
| User accounts and learner flows | Auth, guest demo, onboarding, plans, practice, review, progress and privacy routes described in implementation report | Implemented per report; fresh regression and browser QA pending |
| Admin/content governance | RBAC, publication gate, revisions, reports and audit trail in code/report | Implemented; governance sufficiency still needs review |
| Quran curriculum | Placeholder slots; no verified Quran text, translations or tajwid rulings in repository per implementation report | Blocked / not available |
| General study-skills library | Five published guides reported; editorial review is not educator review | Existing content; scope and quality audit pending |
| AI assistant | Optional adapter; no API key reported; disabled in deployment report | Implemented but disabled; not a core asset or launch dependency |
| Market validation | No completed learner/educator research evidence found in reviewed docs | Not validated |
| First paid offer | Starter kit and related formats are candidates only | Not created/validated as an offer |
| Brand clearance | PDKI/WIPO/domain/social and legal checks outstanding | Unverified |
| IP ownership and contributor rights | Charter defines intended fields; no complete item-level rights register or contributor agreements reviewed | Incomplete |
| Legal/privacy readiness | Checklist exists; Indonesian legal review outstanding | Not cleared |
| Accessibility/browser QA | Manual/browser/screen-reader checks reported not started | Not verified |
| Backup/restore | Implementation report says no Durable Object backup/restore drill | Critical operational gap before material production reliance |
| Revenue, partnerships, institution readiness | No evidence found | Not established |

## 4. Critical documentation inconsistencies

These should be treated as source-of-truth defects, not cosmetic wording.

1. **Documentation-only versus deployed implementation.** README and implementation status describe a deployed full-stack product, but `00-venture-master-charter.md`, `01-venture-operating-model.md`, `decision-register.md`, `technology-architecture.md`, and `roadmap-execution.md` still imply there is no product code/deployment or that the repository is documentation-only.
2. **D1 versus Durable Object SQLite.** The current implementation uses a SQLite-backed Durable Object (`DB_DO`, class `AvenqaraDB`) because the D1 quota was full. Several architecture documents still list D1 as the selected implementation rather than a rejected/contingent option.
3. **PRD not approved versus product already implemented.** The PRD says not approved for build and includes scope not fully implemented, while the app implements a substantial v0.2.0 scope. The PRD must distinguish original intent, implemented scope, deferred scope, and post-implementation change control.
4. **Review intervals are not validated.** The app/report describes an interval ladder (default 1→3→7→14 days), while the learning framework correctly says no interval is endorsed. The product must label these as configurable product heuristics, not evidence-based or religiously authoritative guidance, pending validation.
5. **AI stack documentation conflict.** `wrangler.jsonc` and `docs/IMPLEMENTATION_STATUS.md` retain provider-specific provider/model configuration and assertions. This conflicts with the venture's provider-neutral, no-the named provider direction. No AI key is reported as configured, so the adapter is described as disabled; remove provider-specific defaults and historical instructions from active recommendations. Do not configure or enable any paid provider without explicit approval.
6. **Source/rights fields are not yet a full rights ledger.** Current content schema has source note, license, reviewer and review date, but it does not by itself prove authorship, permission, permitted territories/use, attribution, evidence link, contributor agreement, expiry, or rights holder. A publication gate with text fields is not a substitute for evidence.
7. **Status and dates need a single convention.** Master documents carry different stages and historical assumptions. All canonical docs should identify last-reviewed date, owner, status, and source-of-truth precedence.

## 5. Findings and severity

### F-01 — Canonical venture status is inconsistent
**Severity: High (P1).** Teams and future contributors could build from obsolete documentation-only assumptions or misrepresent the product.  
**Required action:** create a single canonical status page and update README, charter, operating model, PRD, architecture, decision register and roadmap to reflect the real product baseline.

### F-02 — IP-first portfolio is defined but not yet inventoried
**Severity: High (P1).** The ecosystem charter defines an asset lifecycle and fields, but there is no complete item-by-item registry with creator, origin, version, rights evidence, reviewer, dependency, maturity and next action.  
**Required action:** establish IDs and a register; include code, UX, framework, content, research, brand, operational methods, distribution assets and commercial materials. Do not label ideas as owned or protected IP.

### F-03 — Learning framework is design-stage only
**Severity: Critical for religious/learning claims (P0 release blocker).** AVQ-LRN-001 is explicitly not educator-reviewed or validated. It cannot be marketed as an established hifz methodology or evidence-backed retention system.  
**Required action:** qualified Quran educator review for Quran-specific instruction; independent learning-science review for memory/retention claims; learner usability and outcome validation with limitations documented.

### F-04 — Rights and provenance controls are incomplete
**Severity: Critical for content publication (P0 release blocker).** Current publish fields do not demonstrate rights ownership or permission. Quran text, translations, recitation audio, tafsir, fonts, images and third-party materials each require item-level source and permitted-use checks.  
**Required action:** rights/provenance ledger with evidence references, rights holder, license terms, attribution, territory, use restrictions, expiry/review date, author/contributor, and takedown process. Never treat Quran text itself or learner data as venture-owned IP.

### F-05 — Backup/restore and operational recovery are unproven
**Severity: High (P1 before material production use).** Implementation status explicitly reports no Durable Object SQLite backup/restore drill.  
**Required action:** document backup method, frequency, retention, access, restore procedure, recovery point/time objectives, and complete a non-destructive restore rehearsal. No production data changes or migrations without backup and explicit approval.

### F-06 — Security/privacy review is incomplete
**Severity: High (P1 before broader release).** Code contains server-side role checks and password/session helpers; however this selected static review is not a full security audit. Privacy/legal review, data lifecycle verification, rate-limit/abuse assessment, and operational incident ownership remain open.  
**Required action:** threat model, endpoint authorization review, session/logout race review, cookie/CORS/origin review, admin bootstrap and secret rotation review, data export/deletion verification, incident playbook, and Indonesian legal review.

### F-07 — AI system prompt is not a safety boundary
**Severity: High if AI is enabled; currently reduced by reported disabled state.** The AI adapter's prompt prohibits scripture and religious judgments, but model instructions alone cannot guarantee this. The code truncates returned content but no deterministic output policy enforcement is evident in the reviewed adapter.  
**Required action:** keep AI disabled by default; if reconsidered, use strict allowlisted study-planning tasks, explicit user-facing limits, output validation and abuse tests, privacy controls, monitoring, provider terms/cost review, and separate approval. AI must not author scripture, translation, tafsir, tajwid rulings or religious verdicts.

### F-08 — Single named Durable Object may become a scaling and isolation constraint
**Severity: Medium (P2).** The Worker routes all API requests through `idFromName('primary')`, creating a single SQLite-backed Durable Object as the relational store. This simplifies the early system but concentrates throughput and tenant state.  
**Required action:** measure latency, storage/transaction contention, quotas and backup constraints before growth. Do not migrate merely for architectural fashion; compare D1/DO options with real workload and approved cost.

### F-09 — No completed customer discovery or commercial validation
**Severity: High (P1 strategic).** Interview targets and offer candidates exist only as plans in reviewed documents. There is no evidence of actual interviews, demand, willingness to pay, acquisition conversion or repeat use.  
**Required action:** run consent-based adult learner and educator discovery; test one narrowly scoped offer with a real behavioral signal before building additional features.

### F-10 — Product implementation and venture roadmap are disconnected
**Severity: High (P1).** The roadmap treats product build as a future stage, while a substantial app is already built and deployed.  
**Required action:** reframe roadmap around post-build validation, safety/quality remediation, IP asset creation, demand testing and a deliberate build/maintain/pause decision. Avoid feature expansion until those gates pass.

## 6. Selected code-review observations (not exhaustive)

- `requireUser` and `requireAdmin` enforce server-side identity and role checks; this is a positive baseline, not proof all endpoints are safe.
- Session tokens are random opaque values and only SHA-256 hashes are stored. Passwords use PBKDF2-SHA256 with 100,000 iterations. Reassess current security guidance, rate limits and migration strategy with a qualified reviewer.
- `revokeCurrentSession` starts an asynchronous hash/update without awaiting it. The logout route should be checked for race/failure semantics; clearing the browser cookie does not prove server-side revocation completed before the response.
- Admin content publication checks placeholder status, reviewer/date, source note, license and educator-review state. The gate validates field presence/status, not the truth or legal sufficiency of the evidence supplied.
- AI safety restrictions are prompt-based in the reviewed adapter. This is not robust enforcement and must not be described as a guarantee.
- The single `primary` Durable Object is a deliberate early architecture trade-off; monitor it and document recovery before increasing production reliance.
- The test report covers meaningful API/domain paths but explicitly leaves browser E2E, screen reader, mobile visual, contrast and RTL QA unverified.

## 7. Recommended IP-first operating architecture

1. **Venture Office:** strategy, segment, capital constraints, decision register, claims register and stage gates.
2. **Learning IP Studio:** original framework versions, learning-product specifications, worksheets, activity patterns, review logic and educator review records.
3. **Knowledge & Rights Vault:** asset registry, source evidence, licenses, contributor agreements, approvals, version history and takedown records.
4. **Product & Software:** learner app as delivery infrastructure; trace each feature to validated learner jobs and owned/cleared assets.
5. **Editorial & Distribution Engine:** source-led articles, video scripts, short-form content, downloadable resources, channel tests and owned audience.
6. **Offer & Commercialization:** one first product, pricing test, delivery/support/refund terms and unit economics.
7. **Trust & Quality Governance:** educator review, learning-science review, privacy, security, accessibility, legal and claims approval.

**Asset maturity states:** Candidate → Specified → Created → Rights-checked → Reviewed → Tested → Validated → Release-approved → Commercialized → Maintained/retired. An asset must never skip a gate through branding language.

## 8. Priority sequence

### P0 — Correct the source of truth (now)
- Publish this audit and a canonical current-state page.
- Reconcile obsolete docs with deployed application and Durable Object architecture.
- Remove provider-specific active configuration/recommendations; keep AI disabled.
- Separate existing software from unvalidated learning methodology and curriculum.
- Freeze new feature scope pending validation and quality gates.

### P1 — Establish defensible asset governance
- Create asset register with unique IDs and evidence/rights status.
- Create rights/provenance and contributor register.
- Map existing code/UI/docs/content to assets and dependencies.
- Add claims register and review/approval history.

### P1 — Validate the learner problem and first offer
- Conduct adult learner interviews and educator interviews with consent.
- Verify competitors and alternatives using dated primary sources.
- Produce a problem/segment decision memo.
- Create and test one original non-scriptural starter/restart learning pack.
- Record willingness-to-pay evidence and distribution effort.

### P1 — Trust and operational readiness
- Qualified educator review pathway and independent learning-science review.
- Backup/restore rehearsal and security/privacy audit.
- Browser, mobile, keyboard, screen-reader, contrast and RTL QA.
- Indonesian legal/privacy review before broader collection, sales or institutional use.

### P2 — Reassess software investment
Only after the above: decide what to maintain, simplify, pause or extend in the app. Feature expansion, payments, reminders, AI, educator/family accounts and institutional tooling each require a separate evidence-backed decision.

## 9. Release and claim boundaries

Until evidence changes:
- Do not claim AVENQARA's framework is proven, scientifically optimal, educator-approved, or uniquely effective.
- Do not claim verified Quran curriculum or recitation assessment.
- Do not claim brand/trademark clearance or exclusive ownership.
- Do not claim legal compliance, security certification, accessibility conformance or institution readiness.
- Do not monetize, sell, train on, or freely reuse learner personal data.
- Do not publish third-party Quran-related materials without item-level source, rights and qualified review.
- Do not enable AI or paid providers without separate explicit approval.
- Do not deploy, migrate, alter production data, activate billing or change secrets without backup and explicit approval.

## 10. Audit conclusion

AVENQARA has enough technical foundation to support a venture, but its defensibility will not come from the existence of a deployed app or a large document set. It must come from a traceable portfolio of genuinely original work, rights-cleared materials, qualified review, validated learner value, repeatable distribution, and responsible commercialization.

**Strategic recommendation:** maintain the existing app as a controlled delivery asset; stop feature expansion; make the next cycle about source-of-truth correction, IP asset registration, rights governance, learner discovery, and one original first offer. Build the venture's IP and evidence system first, then let validated assets determine the product roadmap.
