# AVENQARA — IP Review & Approval, Release, Maintenance, Commercialization, Protection & Portfolio Scorecard

**Document ID:** AVQ-DOC-IP-04 · **Version:** 1.0 · **Status:** Canonical · **Owner:** IP & Rights Steward / Venture Office · **Last reviewed:** 2026-12-20  
**Purpose:** Define how assets are reviewed, approved, released, maintained, retired, commercialized and scored.  
**Scope:** All IP register assets.  
**Related:** `02-IP-02`, `03-LIS-02`, `12-TQ-*`, `16-REG-01`, `TPL-05`, `TPL-18`, `TPL-19`  
**Review frequency:** Quarterly · **Change history:** 1.0 — 2026-12-20 initial issue.

## 1. Review & approval workflow by asset type

| Asset type | Required reviews before release | Approver |
|---|---|---|
| General study-skills content (no scripture) | Editorial + accessibility QA | Owner |
| Learning framework / curriculum design | Editorial + qualified Quran educator review (for Quran-related instruction) + learning-science review (for retention claims) | Owner, reviewer sign-off |
| Any content with Quran text, verse reference, tafsir, tajwid, religious guidance | Source/rights check + qualified religious review of exact version | Qualified reviewer (accuracy) + Owner (release) |
| Software | Tests, security/privacy review, accessibility check, backup check | Owner (production) |
| Brand assets | Naming/clearance status recorded; claims reviewed | Owner |
| Research outputs | Consent check, anonymisation, evidence labels | Owner |

**Review record must state:** asset ID + version, reviewer name/qualification, scope of review, date, decision (approve / revise / reject), required corrections, limitations. A reviewer's name without a recorded judgment is not approval.

## 2. Release policy

Orchestrated by `TPL-18` release checklist. Minimum conditions:
1. Asset is at `RELEASE APPROVED` (lifecycle).
2. Rights status `cleared for defined use` or `internal-origin claimed` with contributor record.
3. Required review records attached.
4. Claims are within the claims register.
5. Channel/format accessibility checked.
6. Owner approval recorded (and gate record if tied to a stage gate).

## 3. Maintenance & retirement

- **Maintenance:** every released asset gets a next-review date. Trigger a review on: source change, correction report, license expiry, framework version change, or learner feedback indicating harm/confusion.
- **Patch** corrections directly; **minor/major** revisions follow the creation SOP for the changed section.
- **Retirement:** asset review form (`TPL-05`) with reason (superseded, invalid, rights lost, low value, harmful), archive path, and downstream effect (products, channels, courses). Retired assets stay in the register with state `RETIRED` and are not deleted.

## 4. IP risk register (summary — full in `16-REG-09`)

| Risk | Control |
|---|---|
| Unlicensed third-party material | rights checklist gate |
| Unproven authorship / contributor dispute | contributor register + agreement check |
| Trademark conflict on name | clearance pending; no investment in brand assets before check |
| Unauthorized reuse of AVENQARA assets | version marks, licensing terms, detection via periodic search |
| AI-generated content without provenance | AI policy: no scripture; record tool + human edit; review required |
| Leak of pre-release trade secret | access control; limited sharing; confidentiality terms |
| Expired license still in use | license expiry dates in register + monthly review |

## 5. Commercialization & licensing strategy (outbound)

- Commercialize only `RELEASE APPROVED` assets with cleared third-party dependencies.
- Bundle assets into products via `05-PP-02` product lifecycle.
- License assets only with explicit terms (scope, territory, term, fee, attribution, no-rebrand, no religious-content modification).
- Pricing is set per offer, not per asset (`08-CM-01` §3).

## 6. Protection & enforcement (proportionate, budget Rp0)

- **Record:** commit history, version history, dated authorship records, contributor agreements.
- **Mark:** asset ID + version + "© AVENQARA (year)" on released works (name is a working candidate — mark as working brand).
- **Restrict:** keep unpublished assets private.
- **Detect:** occasional search for copies of published assets; record findings.
- **Respond:** documented takedown/licence request; escalate to legal for material cases (with approval).
- **Formal registration (trademark/copyright recordal):** requires Owner approval, cost estimate and clearance check; no filing by default.

## 7. IP valuation methodology (for portfolio prioritisation only, not accounting)

Use a transparent **evidence-based score**, not a monetary claim:

| Dimension | 0–3 | Meaning |
|---|---|---|
| Provenance completeness | 0–3 | sources/rights recorded for all elements |
| Review depth | 0–3 | editorial / qualified / tested |
| Reusability | 0–3 | can serve multiple products/formats |
| Differentiation | 0–3 | original expression beyond generic content |
| Dependencies | 0–3 | few unresolved third-party dependencies |
| Evidence of demand | 0–3 | learner/buyer evidence exists |

Sum /18. Components scoring 0 are not rejected but flagged. Never report this as a monetary valuation or as proof of legal protection.

## 8. IP Portfolio Scorecard (definitions live in `13-PM-01`)

| Metric | Definition | Source |
|---|---|---|
| Assets by lifecycle state | count per state | register |
| Rights completeness % | assets with full evidence / assets requiring it | register |
| Review coverage % | assets with required review / assets requiring review | register |
| Overdue reviews | assets past next-review date | register |
| Commercialized assets | count at COMMERCIALIZED | register + product records |
| Corrections open | unresolved correction records | registers |

No numerical targets are set until a baseline exists. Baseline = first monthly count.
