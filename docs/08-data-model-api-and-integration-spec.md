# Data Model, API, and Integration Specification
**Status:** Conceptual contract; implementation schema not approved.

## Data design rules
Store only what the learner needs the product to remember. Separate identity from learning activity where practical. Do not store Quran text copied from unverified sources. Use stable canonical reference IDs. Avoid raw audio and free-text religious/confessional data in the initial product.

## Entity catalogue
| Entity | Purpose | Sensitive fields / controls |
|---|---|---|
| users | account identity | minimal identifier; deletion |
| learner_profiles | pace, preferences | optional; editable |
| learning_plans | goals and cadence | learner-owned |
| plan_items | planned units/references | canonical source IDs |
| practice_sessions | activity record | no correctness inference |
| review_items | due review state | explainable schedule |
| content_assets | authored learning assets | version/reviewer/license |
| source_references | verified source metadata | provenance and rights |
| consent_records | purpose and consent version | immutable audit |
| privacy_requests | export/deletion workflow | restricted access |
| audit_events | privileged actions | no sensitive payload |

## API conventions
- JSON over HTTPS; version API contracts.
- Validate all input at boundary.
- Use stable error codes and correlation IDs.
- Paginate list endpoints.
- Idempotency for retry-prone writes.
- Enforce owner/role authorization at server.
- Never return secrets or internal audit details to learner.
- Rate-limit auth, writes, and public endpoints.

## Integration inventory
Potential integrations: verified Quran source API/provider; authentication; email/reminders; payment provider; analytics; storage. Each integration requires documented owner, purpose, data shared, legal basis/consent, pricing/free-tier verification, availability risk, and exit plan.

## Source registry fields
source_id, provider, canonical_reference_scheme, edition/translation, version, license, attribution, allowed use, territory, verification date, reviewer, fallback, and status.

## Contract tests
Test invalid input, unauthorized access, cross-user access denial, duplicate requests, deleted users, missing source references, stale content versions, rate limits, and export/delete behavior.
