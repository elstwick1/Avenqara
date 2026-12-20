# AVENQARA — Product Brief, Requirements, Validation, Release Governance & Retirement

**Document ID:** AVQ-DOC-PP-02 · **Version:** 1.0 · **Status:** Canonical SOP set · **Owner:** Product Portfolio · **Last reviewed:** 2026-12-20  
**Purpose:** Practical process and templates for defining, validating, releasing and retiring a product.  
**Scope:** Any product/offer in the portfolio. Software delivery is governed by `11-AT-*`.  
**Related:** `05-PP-01`, `08-CM-*`, `TPL-16`, `TPL-17`, `TPL-18`, `TPL-32`  
**Review frequency:** Annual · **Change history:** 1.0 — 2026-12-20 initial issue.

---

## SOP PP-01 — Product Brief

**Purpose:** Define a product precisely enough to build and validate.
**Trigger:** opportunity scored ≥10 and has a candidate segment + job.
**Owner:** Product owner.
**Prerequisites:** evidence ledger entries for the job; segment selected; asset availability checked.
**Steps:**
1. Complete `TPL-16` Product Brief: product ID, name (working), layer PRODUCT, format code, segment, job ID, problem evidence, promise (honest), measurable outcome, included assets (IDs+versions), format, delivery, prerequisites, exclusions, rights/review requirements, pricing hypothesis only, support boundary, success metrics, stop criteria, owner.
2. Check asset availability: which asset IDs already exist vs need creation (`16-REG-01`).
3. Rights/review plan: what will need qualified review; is a reviewer available? If no → the brief states a blocker.
4. Decision memo if it becomes the primary priority.
**Required evidence:** brief, evidence references, asset gap list.
**Quality controls:** promise cannot exceed claims register; no pricing commitment.
**Records:** `16-REG-05` row updated to `BRIEFED`.

---

## SOP PP-02 — Product Requirements (non-software)

**Purpose:** Specify the product's content, format, delivery and acceptance criteria.
**Trigger:** brief approved.
**Owner:** Product owner + Learning editor.
**Steps:** list requirements (content pieces, formats, instructions, support materials); acceptance criteria per requirement; delivery format (PDF/print/web/audio); file naming & version per `02-IP-01`; support boundary; accessibility requirements (LIS-03); acceptance test by a sample learner.
**Records:** requirements linked to asset IDs; traceability note.
**Quality controls:** each requirement → asset → test → release checklist row.

---

## SOP PP-03 — Product Validation

**Purpose:** Obtain evidence that the product solves the job before release.
**Trigger:** prototype or v0 asset set exists; reviews done sufficiently for testing.
**Owner:** Product owner.
**Steps:**
1. Define the test in an experiment card (`TPL-15`): target outcome (behavioural, e.g. completion, return use, stated usefulness), sample (adults, consented), duration (e.g. 2–4 weeks), success threshold, stop condition, cost cap.
2. Recruit adult participants; consent.
3. Deliver manually (no payment, no automation if not needed).
4. Observe: did they start? complete? return to review? what confused them?
5. Write validation report `TPL-17`: n, method, results vs threshold, limitations, counter-evidence, decision (proceed / revise / stop).
6. Update stage gate G4 record (`TPL-32`).
**Required evidence:** experiment card, results, report, participant consent records (no personal data in report).
**Quality controls:** threshold set in advance; no testimonials without consent; never imply efficacy from interest.
**Records:** `16-REG-04` entries; product state.

---

## SOP PP-04 — Product Release Governance

**Purpose:** Approve a product for public release.
**Trigger:** validation passed.
**Owner:** Owner (approver).
**Steps:**
1. Complete `TPL-18` release checklist: all included assets `RELEASE APPROVED`; rights cleared; qualified review complete; claims checked; accessibility; terms/refund wording; support contact; delivery tested (file opens, printable, etc.); pricing final recorded; disclaimer "not a substitute for a qualified teacher".
2. Remove or label any element with unresolved rights.
3. Record gate G5 decision (`TPL-32`).
4. Release; record date, version, channels.
**Approval:** Owner. Payments require separate explicit approval (not automatic with release).
**Records:** release checklist, gate record, product register update, `16-REG-08` claims.

---

## SOP PP-05 — Product Maintenance & Retirement

**Maintenance trigger:** learner feedback, correction report, asset version change, rights expiry, support burden, or calendar review. Record the update (version, what changed, who approved).
**Retirement trigger:** non-viable, superseded, harmful, rights lost, or no demand after a fair test.
**Retirement steps:** decision memo → notify buyers (if any) and offer alternative/refund path as applicable → archive product + assets (asset review form `TPL-05`) → update registers → remove from active offers → record date.
**Rule:** retired products and assets remain recorded; they are never deleted from the history.

## 1. Portfolio review template fields (summary)

For each product: ID, stage, latest evidence, validation status, purchase/usage signal, support burden (owner-hours), contribution (if any), decision (INVEST/MAINTAIN/VALIDATE/PAUSE/RETIRE), next action.

## 2. What counts as a live product

A product is *live* only when: a release gate record exists, a release date exists, and it can be obtained by a customer through a named channel. Everything before that is a candidate.
