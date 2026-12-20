# AVENQARA — Document Dependency & Consistency Map

**Document ID:** AVQ-DOC-IDX-003 · **Version:** 1.0 · **Status:** Canonical navigation aid · **Owner:** Venture Office · **Last reviewed:** 2026-12-20

## 1. Purpose

Shows which documents depend on which, so a change in one domain triggers review of every affected document. If A → B, a material change to A requires checking B.

## 2. Primary dependency flow

```
Venture Foundation (00)
   ├─→ Governance & Decision Rights (01) ─→ Decision Register
   ├─→ IP Portfolio (02) ─→ IP Asset Register ─→ Rights/Provenance (02-IP-03)
   │        └─→ Learning IP Studio (03) ─→ Learning Framework ─→ Product Portfolio (05)
   ├─→ Research & Intelligence (04) ─→ Evidence Ledger ─→ Product Portfolio (05) ─→ Commercialization (08)
   ├─→ Brand (06) & Distribution (07) ─→ Audience metrics ─→ Commercialization (08)
   ├─→ Finance & Economics (09) ─→ Unit economics ─→ Stage-gate financial criteria
   ├─→ Venture Operations (10) ─→ SOPs ─→ Templates (15) & Registers (16)
   ├─→ Application & Technology (11) ─→ As-built status ─→ PRD (06) ─→ Change approval (01)
   ├─→ Trust, Quality, Compliance (12) ─→ Release gates ─→ every public release
   └─→ Performance Management (13) & Roadmaps/Stage Gates (14)
```

## 3. Dependency and consistency rules

| If this changes… | …re-check these |
|---|---|
| Venture scope or positioning (`00`) | `CANONICAL-STATUS.md`, `01` decision rights, `05` portfolio, `16` registers, README |
| Decision rights or reserved approvals (`01`) | `10` SOP approvals, `15` templates (approval fields), `14` stage gates |
| IP taxonomy or lifecycle (`02-IP-01`, `02-IP-03`) | `AVENQARA-IP-ASSET-REGISTER.md`, `16-REG-01..03`, `03` asset briefs |
| Rights policy (`02-IP-03`, rights governance doc) | `03` release checklist, `07` content SOP, `12` release gates, claims register |
| Learning Framework version (`AVQ-LRN-001`) | `03` lesson/objective standards, `05` product briefs, `TRACEABILITY.md`, product claims |
| New research evidence (`04`, evidence ledger) | `05` prioritization, `08` pricing/offer, `14` G2 evidence, scorecard baselines |
| Product release or retirement (`05`) | `08` commercialization, `13` scorecards, `16-REG-05`, `CANONICAL-STATUS.md` |
| Brand claims policy (`06`) | `07` content SOP, `12` public claims register, `04-brand` legacy doc |
| Channel or distribution change (`07`) | `13` distribution scorecard, `08` acquisition model |
| Price, fee or business model change (`08`) | `09` unit economics, `01` reserved approvals, `16-REG-06/07` |
| Finance policy or cost structure (`09`) | `08` offer viability, `14` G4/G5 economics criteria, spend approvals |
| SOP or cadence (`10`) | `15` templates, `16` registers, `AVENQARA-VENTURE-OPERATING-CADENCE-AND-SOP-CATALOG.md` |
| Application architecture or as-built state (`11`) | `06` PRD status, `IMPLEMENTATION_STATUS.md`, `CANONICAL-STATUS.md`, ADR log |
| Privacy / religious review / legal policy (`12`) | `03` review SOP, `07` content SOP, `11` security controls |
| Metric definition (`13`) | `14` gate evidence, scorecard baselines, dashboards (none exist yet) |
| Stage gate criteria (`14`) | `16` gate records, `13` scorecards, roadmap |

## 4. Cross-domain consistency checks (run quarterly and at any material change)

| Check | Rule | Result (2026-12-20) |
|---|---|---|
| Charter ↔ operating model ↔ boundaries | Same venture definition and layer separation | PASS — consistent three-layer framing |
| Governance ↔ reserved approvals ↔ SOPs | Every approval-gated action appears in decision rights | PASS |
| IP strategy ↔ asset register | Every category in strategy has a register path | PARTIAL — register is initial inventory; not all categories populated |
| Learning framework ↔ content rights | Quran content kept outside venture-owned IP | PASS — stated in both |
| Research ↔ product validation | No product validated without evidence ledger entries | PASS — by design; ledger empty |
| Product portfolio ↔ commercialization | No price or product locked before evidence | PASS — candidates only |
| Distribution ↔ brand governance | Claims policy referenced by content SOP | PASS |
| Finance ↔ unit economics | Same definitions of contribution margin, CAC, cost-to-serve | PASS — definitions consistent in `09-FE-02` and legacy finance doc |
| SOPs ↔ templates | Every SOP names a template/record | PASS — see `10-VO-02` §4 |
| Scorecards ↔ stage gates | Gate evidence maps to a metric or record | PASS — see `14-RS-02` §4 |
| Roadmap ↔ stage gates | Every roadmap lane maps to a gate | PASS |
| Application governance ↔ as-built status | PRD marks implemented vs deferred truthfully | PASS — audit reconciliation items retained |

## 5. Duplicate/conflict handling

1. Prefer the canonical document named in `INDEX.md` §5.
2. Mark the other document as `Supporting` or `Superseded` in its header and in `INDEX.md` §6.
3. Record any substantive conflict fix in `decision-register.md` only if it changes a decision; otherwise note in the change history of the canonical doc.

## 6. Standing link check

A repository link check (script) verifies that relative Markdown links in `docs/` resolve to existing files. Run before each push: see `docs/INDEX.md` §7 and the execution report.
