# AVENQARA — Operational Templates TPL-25 to TPL-33 (Risk, Incident, Reviews, Stage Gate)

**Document ID:** AVQ-DOC-TPL-05 · **Version:** 1.0 · **Status:** Canonical template library · **Owner:** Venture Office / Trust & Quality · **Last reviewed:** 2026-12-20  
**Purpose:** Templates for risk assessment, incidents, complaints, corrective action, weekly/monthly/quarterly reviews and stage-gate approval.  
**Related:** `01-VG-03`, `10-VO-01`, `10-VO-02`, `14-RS-02`  
**Review frequency:** Annual · **Change history:** 1.0 — 2026-12-20 initial issue.

---

## TPL-25 — Risk Assessment

```
RISK ID: R-____        Date: ____        Assessed by:
Category: R-REL / R-IP / R-PRV / R-SEC / R-LEG / R-FIN / R-OPS / R-REP / R-LRN / R-TEC
Description (cause → event → consequence):
Likelihood (1–5): ___     Impact (1–5): ___     Score: ___
Existing control: ____________   Residual score: ___
Treatment: PREVENT / DETECT / CORRECT / ACCEPT (accept requires Owner decision + review date)
Treatment action, owner, date:
Linked records: incident / decision memo / register
Status: open / mitigated / accepted / closed        Next review: ____
```

## TPL-26 — Incident Report

```
INCIDENT ID: INC-____        Reported: ____ (date/time)        Reported by:
Type: privacy / security / content / religious accuracy / rights / availability / governance / other
Severity: S1 (critical) / S2 (high) / S3 (medium) / S4 (low)
What happened (facts only):
When detected / how detected:
Affected: assets / users / systems / records (count if known)
Immediate containment taken (time):
Evidence preserved (logs, versions, links):
Notification needed? (legal/ethical): yes ☐ no ☐ → to whom, when:
Root cause (5 whys — brief):
Corrective action (TPL-28 ID):
Status: OPEN / CONTAINED / RESOLVED / CLOSED
Closed by: ______ date: ____
```

## TPL-27 — Customer Complaint Record

```
COMPLAINT ID: COR-____        Date: ____        Channel: email / form / other
Category: content accuracy / access / payment / support / privacy / other
Summary (no unnecessary personal data):
Resolution offered:
Root cause required? yes ☐ no ☐ → CAR-____
Status: OPEN / RESOLVED / CLOSED        Date closed: ____
```

## TPL-28 — Corrective Action Record

```
CAR ID: CAR-____        Source: incident INC-____ / complaint COR-____ / audit / self-review
Problem (what went wrong):
Root cause:
Corrective action (what changes — process, document, code, register):
Owner: ______        Due: ____        Status: OPEN / DONE
Verification (how we know it worked):
Linked document / SOP update: ____________
```

## TPL-29 — Unit Economics Worksheet

```
WORKSHEET ID: UE-____        Product ID / version: ____        Date: ____
Price (gross): ______            Label: HYPOTHESIS / FACT
Payment / platform fee: ______   Label: ASSUMPTION (provider: not chosen)
Refund rate assumption: ____%    Label: ASSUMPTION
Applicable tax: ______           Label: UNKNOWN (needs Indonesian tax advice — LV-02)
Variable cost per order (delivery): ______
Support cost per order (minutes × own hourly value): ______
Owner-hours to create (one-off): ____
Owner-hours to maintain / month: ____
Fixed monthly cost: ______
Contribution per order = net revenue − variable cost = ______
Break-even volume = fixed cost ÷ contribution = ______
Owner-hours per order (incl. support) = ______
Sensitivity: if conversion halves → ______ ; if refunds double → ______
Limitations / unknowns:
```

## TPL-30 — Weekly Execution Report

```
WEEK: ____ (start – end)        Owner:
1. Primary priority (one):
2. Active experiment (one, if any): EX-____
3. Completed last week (with evidence links):
   - ______ → evidence: ______
4. Blockers / approvals needed:
5. Next week outcomes (≤3): [outcome — owner — date — evidence artefact]
6. Decisions / risks raised:
7. Owner-hours this week (optional until ledger active): ____
```

## TPL-31 — Monthly Operating Review

```
MONTH: ____        Attendees: ______        Date: ____
1. Learner evidence (new ledger entries: ____) — key findings:
2. Venture scorecard snapshot (V-01..V-06; where unmeasured state so):
3. IP lifecycle & rights gaps (IP-01..IP-06):
4. Research counter-evidence:
5. Distribution by channel (D-01..D-05):
6. Product portfolio (P-01..P-07 if any live):
7. Application health (A-01..A-05) — separate section:
8. Cash, commitments, owner-hours (F-01..F-05):
9. Risks (new/changed from 16-REG-09):
10. Decisions: CONTINUE / CHANGE / STOP — [item — decision — owner — follow-up]
```

## TPL-32 — Quarterly Portfolio Review & Stage-Gate Approval Record

```
QUARTER: ____        Date: ____        Owner:
A. STAGE-GATE DECISION
   Gate: G0 / G1 / G2 / G3 / G4 / G5 / G6 / G7
   Entry criteria met? (per 14-RS-02) — evidence list: ____________
   Required work / evidence attached: ____________
   Accountable approver: ______
   Decision: PASS / FAIL / PAUSE (condition + resume trigger): ____________
   Evidence labels for each item:
B. PORTFOLIO ACTIONS (for each initiative)
   | ID | Layer | Lane | Stage | Action (INVEST/MAINTAIN/VALIDATE/PAUSE/RETIRE) | Evidence | Next step |
C. NEXT QUARTER PRIMARY PRIORITY: ____________
D. REJECTED ALTERNATIVES & OPPORTUNITY COST: ____________
E. RISK REVIEW: (top 3 risks + control test result)
```

## TPL-33 — Monthly Financial Report

```
MONTH: ____        Date: ____
Cash in / out (from TPL-24): in ____  out ____  closing ____
Approved-but-unspent: ____      Commitments due 90 days: ____
Revenue by product (16-REG-07): ____
Refunds: ____
Owner-hours by function (16-REG-13): ____
Unit economics per product (if any): ____
Unapproved spend incidents: ____
Risks / decisions needed: ____________
```

## Final ID conventions

- Incident: `INC-____` · Complaint: `COR-____` · Corrective action: `CAR-____` · Risk: `R-____` · Unit economics: `UE-____`
- Every template record is stored in the relevant register in `16-registers-and-ledgers/` or the registers it names.
