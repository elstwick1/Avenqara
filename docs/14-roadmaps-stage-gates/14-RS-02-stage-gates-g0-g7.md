# AVENQARA — Stage Gates G0–G7

**Document ID:** AVQ-DOC-RS-02 · **Version:** 1.0 · **Status:** Canonical · **Owner:** Venture Office · **Last reviewed:** 2026-12-20  
**Purpose:** Define the eight stage gates with entry criteria, required work, required evidence, accountable owner, approval, exit criteria and fail/pause conditions.  
**Scope:** All venture work. Gate records use `TPL-32`.  
**Related:** `AVENQARA-VENTURE-PORTFOLIO-AND-STAGE-GATE-ROADMAP.md`, `14-RS-01`, `13-PM-01`, `01-VG-01`  
**Review frequency:** Quarterly · **Change history:** 1.0 — 2026-12-20 initial issue.

## 0. Gate rules

- A gate passes only when the evidence is attached and the accountable approver records the decision.
- A checklist is not proof of validity; specialist review cannot be simulated by AI or self-certified outside competence.
- Gates may be re-opened if evidence changes (source change, incident, licence expiry).
- **Current gate position (2026-12-20):** G0 — documentation baseline exists; execution evidence (operating cycles) not yet recorded. **G1 has not passed.**

---

## G0 — Venture Control

| Element | Definition |
|---|---|
| Purpose | Establish operating control: boundaries, owner, approvals, risk, cadence |
| Entry criteria | Repository exists; charter exists |
| Required work | Boundaries doc; governance & decision rights; operating cadence; risk framework; policy manual; canonical status |
| Required evidence | Documents linked in `INDEX.md`; decision register D-001..D-0xx; at least one weekly report and one monthly review record executed |
| Accountable owner | Venture Owner |
| Approval | Owner |
| Exit criteria | Operating baseline accepted; first cadence cycle recorded |
| Fail / pause conditions | No recorded operating cycle; unapproved spend or change; boundaries not respected |

**Status: PARTIAL** — documents exist; execution records (weekly/monthly) do not.

---

## G1 — Asset and Rights Truth

| Element | Definition |
|---|---|
| Purpose | Know what we own, what we licence, and what is blocked |
| Entry criteria | G0 baseline accepted |
| Required work | Every existing asset registered; contributors recorded; third-party elements licensed/flagged; SBOM; provenance records; placeholders isolated |
| Required evidence | `16-REG-01` rows with fields; `16-REG-02` contributor records; `16-REG-03` third-party records; provenance ledger; blocked list |
| Accountable owner | IP & Rights Steward |
| Approval | Owner |
| Exit criteria | All assets classified (rights status not blank); blocked items isolated from publication; commercial release of uncleared items prevented |
| Fail / pause conditions | Asset with unknown rights published; contributor unknown for commercially-released asset; dependencies uninventoried |

**Status: NOT PASSED** — register is initial inventory; contributor records and SBOM missing.

---

## G2 — Learner and Market Evidence

| Element | Definition |
|---|---|
| Purpose | Replace assumption with evidence about the learner problem, segment and alternatives |
| Entry criteria | G1 in progress (evidence work can start, but product decisions wait) |
| Required work | Adult learner interviews (≥8–12 per leading segment), educator interviews, competitor/alternative scan, evidence ledger, synthesis with counter-evidence |
| Required evidence | `16-REG-04` entries; consent records; synthesis memo; segment & job decision memo |
| Accountable owner | Research lead |
| Approval | Owner |
| Exit criteria | A selected segment and job with repeated, severe, currently-unsolved evidence; alternatives documented; counter-evidence addressed |
| Fail / pause conditions | Evidence insufficient/contradictory → repeat research; no adults reachable → pause |

**Status: NOT STARTED** — ledger empty.

---

## G3 — Learning IP Readiness

| Element | Definition |
|---|---|
| Purpose | Have an original, rights-clear, reviewed, testable learning asset set |
| Entry criteria | G2 evidence (at least a selected job) |
| Required work | Framework reviewed by qualified Quran educator (for Quran-related instruction) and learning-science reviewer (for retention claims); asset set built from brief; provenance/rights checked; editorial + accessibility QA; learner test plan |
| Required evidence | `TPL-08` qualified review records; `TPL-04` asset briefs; `TPL-18` pre-release checklist; test record |
| Accountable owner | Learning IP Studio |
| Approval | Owner + qualified reviewer (accuracy) |
| Exit criteria | An approved, testable asset set (non-scriptural or fully reviewed scriptural) with review records on the exact versions |
| Fail / pause conditions | No qualified reviewer available; rights unclear; unverified source → hold |

**Status: BLOCKED** — no qualified reviewer; framework v0.1 unreviewed.

---

## G4 — Product Validation

| Element | Definition |
|---|---|
| Purpose | Demonstrate that a defined offer solves the job for real learners |
| Entry criteria | G3 asset set; product brief |
| Required work | Experiment card; adult participant test; validation report; pricing research P1–P3; unit economics draft |
| Required evidence | `TPL-15` experiment card + results; `TPL-17` validation report; `TPL-29` worksheet draft |
| Accountable owner | Product Portfolio |
| Approval | Owner |
| Exit criteria | Pre-set success threshold met with documented limitations; or a recorded stop/revise decision |
| Fail / pause conditions | Threshold not met → revise or stop; harm or confusion → stop; thresholds not set in advance → invalid test |

**Status: NOT STARTED.**

---

## G5 — Commercial and Release Readiness

| Element | Definition |
|---|---|
| Purpose | Release a product/content safely and legally |
| Entry criteria | G4 passed |
| Required work | All assets RELEASE APPROVED; rights cleared; qualified review; claims register entries; legal verification LV-01..LV-05 (as applicable); terms/refund; support contact; accessibility; pricing decision; commercial readiness checklist |
| Required evidence | `TPL-18` release checklist; `TPL-32` gate decision; `16-REG-08` claims; `16-REG-10` legal items closed or explicitly accepted risk |
| Accountable owner | Owner |
| Approval | Owner (explicit; payment activation separately approved) |
| Exit criteria | Release approved with evidence; no unresolved blocker |
| Fail / pause conditions | Any missing rights/review; legal matter open; claim not verified |

**Status: NOT STARTED.**

---

## G6 — Repeatable Operations

| Element | Definition |
|---|---|
| Purpose | Prove the acquisition → delivery → support → retention loop repeats without heroics |
| Entry criteria | G5 passed and at least one release executed |
| Required work | Channel repeatability evidence; delivery/support burden measured; contribution margin actuals; retention/repeat data; documented SOPs executed |
| Required evidence | Distribution scorecard (`D-01..D-05`); finance actuals (`F-01..F-05`); product scorecard (`P-01..P-07`); SOP execution records |
| Accountable owner | Finance & Operations |
| Approval | Owner |
| Exit criteria | Repeatable acquisition at Rp0 or approved budget; support within capacity; positive contribution; retention evidenced |
| Fail / pause conditions | Support burden > capacity; contribution negative; channel not repeatable → narrow or retire |

**Status: NOT STARTED.**

---

## G7 — Portfolio Expansion

| Element | Definition |
|---|---|
| Purpose | Add the next lane (product, segment, educator/institution, language, licence) |
| Entry criteria | G6 passed |
| Required work | New segment/product evidence; capacity and risk review; legal review for institutions; asset reuse plan |
| Required evidence | New evidence ledger entries; `TPL-01` decision memo; `TPL-32` record |
| Accountable owner | Venture Owner |
| Approval | Owner |
| Exit criteria | New lane approved with evidence and capacity |
| Fail / pause conditions | No capacity; unvalidated demand; new legal exposure |

**Status: NOT STARTED.**

---

## Gate evidence ↔ metric map

| Gate | Primary metrics |
|---|---|
| G0 | V-01, V-05, V-06 |
| G1 | IP-01, IP-02, IP-03, IP-04 |
| G2 | (evidence ledger entries; not quantitative) |
| G3 | L-01, IP-03, T-04 |
| G4 | L-03, P-01 (pilot) |
| G5 | T-01, T-05, F-01, F-03 |
| G6 | D-01..D-05, P-01..P-07, F-02, F-04 |
| G7 | V-04, F-05 |
