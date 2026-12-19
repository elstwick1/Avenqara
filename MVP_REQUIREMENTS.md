# Requirements — AVENQARA MVP

**Source of truth:** `/home/ubuntu/avenqara-audit` branch `main`, README and all `docs/` files (31 documentation files). **Status:** prototype implementation; product validation, religious review, brand clearance, privacy/legal review, and production approval remain outstanding.

## Product promise and scope
AVENQARA is a learning-IP-led Quran memorization ecosystem, not merely an app. This first navigable prototype helps learners orient, set a modest editable pace, record practice, revisit due items, reflect, find reviewed learning resources, and recover after a lapse. The initial adult beginner/re-starter/busy-adult audience remains an unvalidated hypothesis. It must not claim validated efficacy, user traction, market gap, or legal brand clearance.

## Product requirements
- **FR-01 Onboarding:** gather only non-sensitive learner stage, available minutes, practice days and goal; allow editing; persist locally. Explain that the audience is a hypothesis.
- **FR-02 Plan:** deterministic, transparent, editable weekly plan with pause/resume and pace change.
- **FR-03 Practice:** structured session checklist, optional private note and completion/edit/undo; completion is not evidence of recitation accuracy.
- **FR-04 Review:** explainable due queue, completion, and rescheduling; no claim that schedule guarantees retention.
- **FR-05 Progress:** report self-recorded sessions and review activity only; never present activity as mastery.
- **FR-06 Content:** library and detail pages show fictional educational examples as drafts needing qualified educator review. No verse, Arabic text, translations, references, recitation, tajwid ruling or religious claim may be generated or fabricated. No verified source assets exist in the repository; reference pointers are not shown as canonical Quran references.
- **FR-07 Editorial workspace:** local demo create/edit/draft/publish-state metadata for learning assets with version, source, license, reviewer, and audit history; nothing is represented as actually reviewed or published.
- **FR-08 Privacy:** privacy/settings/safety pages; consent boundaries; local JSON export; deletion of local data; no account, analytics, voice, minors, geolocation, or external integrations.
- **FR-09 Routes:** home, method, resource library/detail, onboarding, learner dashboard/plan/practice/review/progress/settings, admin, pricing (no checkout), FAQ, help/contact, privacy, terms, safety.
- **FR-10 Accessibility and layout:** mobile-first responsive Indonesian UI; keyboard-visible focus; semantic HTML and labels; high contrast; reduced motion; no decorative sacred calligraphy. RTL-ready structure without unverified Arabic content.

## Commercial / operational constraints
- Free-first, preview/development only. Checkout, payments, subscriptions, institutional billing, production database, account authentication, secrets, paid services, domain/DNS, and production publishing are not configured.
- No production publishing, external data collection, purchases, or charges.
- Persist only to the browser's localStorage and label demo/local mode prominently. Do not imply local state is a secured account, synced, backed up, or isolated from other users of the browser profile.
- Admin is a local prototype UI without server authorization; never present as a secure admin system.

## Acceptance
1. All listed routes navigate and render; direct SPA routes work.
2. New user can finish onboarding, save a plan, log a practice session, complete/reschedule review, and observe progress after reload.
3. Plan pace can be edited/paused; lapse recovery is non-shaming.
4. Library lesson detail clearly marks draft/review/source/licensing status.
5. Admin can update fictional metadata/status locally, record an audit note, and revert local changes/reset sample content.
6. Privacy controls can export and erase local data; no data leaves the device.
7. Price/contact controls never initiate checkout or fake a submission. Contact form performs only client-side validation and reveals mailto option; no message is sent by the application.
8. Layout adapts to mobile, supports keyboard focus, and works without Arabic/Quran text content.
9. Project setup, test, QA, limitations, blockers, and deployment readiness are documented.
