# Product Requirements Document (PRD) — Avenqara Learner Experience
**Status:** Baseline requirements / as-built reconciliation required · **Version:** 0.2 · The initial learner application is already implemented; this PRD is not a prospective authorization to build or deploy.

## 1. Product vision
A low-friction digital companion that helps a learner plan, practice, review, and reflect on Quran memorization with verified references and transparent human-review boundaries.

## 2. Problem statement
The exact priority problem and target segment remain hypotheses. Research must confirm whether the most valuable first job is starting, restarting, consistency, review planning, or retention.

## 3. Users and roles
- Learner: owns personal goals, plan, sessions, and review schedule.
- Educator (future): provides approved content or feedback with explicit learner authorization.
- Parent/guardian (future): only for a separately designed child-safe experience and appropriate consent.
- Admin/editor: manages versioned learning content with audit trail.

## 4. MVP outcome
A learner can create a realistic plan, complete a memorization session, see what to review next, and understand their progress without needing AI recitation scoring or uploading voice recordings.

## 5. Candidate MVP scope
P0: onboarding and goal selection; accessible plan setup; verified source references; daily session checklist; review queue; progress summary; pause/restart flow; privacy notice; export/delete pathway; responsive and Arabic/RTL support.
P1: optional account sync; reminders with consent; downloadable plan; educator-reviewed resource library.
Out of scope: AI-generated Quran text; automatic tajwid verdicts; public profiles/social feed; competitive leaderboards; child accounts; live coaching; payments; institutional dashboards; audio storage.

## 6. User stories and acceptance criteria
**Plan:** As a learner, I can set a realistic weekly pace. Given valid preferences, when I save a plan, the system shows a schedule that can be edited or paused; no shame language or impossible default.
**Practice:** As a learner, I can record a session as complete. Completion is explicit, editable, and does not imply recitation correctness.
**Review:** As a learner, I can see due review items. The queue explains why an item is due and lets me reschedule.
**Restart:** As a learner returning after a lapse, I can resume without losing history or receiving guilt messaging.
**Reference:** Every Quran reference resolves to a configured verified source identifier; the app never composes or guesses verse text.
**Privacy:** A learner can understand collected data and request export/deletion through a documented process.
**Accessibility:** Core flows work by keyboard, screen reader, sufficient contrast, zoom, mobile viewport, and RTL text layout.

## 7. Functional requirements
- FR-01 onboarding captures only necessary preferences.
- FR-02 plan generation uses transparent deterministic rules, editable by learner.
- FR-03 session records completion and optional private note.
- FR-04 review scheduler produces explainable due items.
- FR-05 progress shows behavior metrics, not false claims of mastery.
- FR-06 source catalog stores canonical source ID, edition/version, license, and review status.
- FR-07 content publication requires reviewer and release state.
- FR-08 account data can be exported/deleted under policy.
- FR-09 all private endpoints enforce server-side ownership checks.
- FR-10 reminders are opt-in and frequency-limited.

## 8. Non-functional requirements
Security: least privilege, validated input, rate limiting, secure secrets, audit logs.
Reliability: graceful offline/poor-network behavior for core static resources; no silent data loss.
Performance: establish measurable budgets during prototype; avoid arbitrary claims before measurement.
Accessibility: target WCAG 2.2 AA as design goal, validate with tests.
Localization: Indonesian first hypothesis; English and Arabic/RTL support considered in architecture.
Privacy: data minimization, retention schedule, consent and deletion.
Maintainability: versioned schemas, migrations, tests, documented recovery.

## 9. Analytics events (minimal)
onboarding_completed, plan_created, session_started, session_completed, review_due_viewed, review_completed, plan_paused, plan_resumed, resource_opened, export_requested, deletion_requested. Avoid capturing Quran recitation or private notes in analytics.

## 10. Success metrics
Activation: onboarding-to-plan conversion.
Practice: weekly active practice days and session completion.
Review: due-review completion and reschedule rate.
Retention: learner-reported recall and delayed review outcomes, measured carefully.
Trust: support complaints, content corrections, deletion completion, consent withdrawal.
Commercial: offer conversion and contribution margin only after payments are approved.

## 11. Open questions
Which learner segment? Which source provider and license? Which curriculum model is educator-approved? Is account creation necessary? What is the smallest useful review algorithm? Which accessibility/localization requirements are launch-critical?

## 12. Release gate
No implementation until discovery findings, content source/rights, educator review, privacy assessment, acceptance tests, cost estimate, and explicit build approval are documented.


## 13. Implementation reconciliation
The initial product implementation exists and is documented in `docs/IMPLEMENTATION_STATUS.md`. This PRD must be maintained as a requirements baseline, not as a statement that the product has not been built. For every requirement, record one of: implemented and tested; implemented but not fully verified; partially implemented; deferred; rejected; or not applicable. The current implementation does not establish validated learning outcomes, verified Quran curriculum, legal readiness, or commercial demand. Do not authorize further feature work from this PRD alone.
