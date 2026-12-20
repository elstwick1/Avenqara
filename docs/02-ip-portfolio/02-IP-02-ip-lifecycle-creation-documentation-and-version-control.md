# AVENQARA — IP Lifecycle, Creation SOP, Documentation Standard & Version Control

**Document ID:** AVQ-DOC-IP-02 · **Version:** 1.0 · **Status:** Canonical · **Owner:** Learning IP Studio / IP & Rights Steward · **Last reviewed:** 2026-12-20  
**Purpose:** Define the asset lifecycle, how new assets are created, documented, versioned and transitioned.  
**Scope:** All assets in the IP register.  
**Related:** `02-IP-01`, `02-IP-04`, `03-LIS-02`, `TPL-04`, `TPL-05`, `16-REG-01`  
**Review frequency:** Quarterly · **Change history:** 1.0 — 2026-12-20 initial issue.

## 1. Asset lifecycle (governing states)

```
CANDIDATE → SPECIFIED → CREATED → PROVENANCE CHECKED → RIGHTS CHECKED
  → REVIEWED → TESTED → VALIDATED → RELEASE APPROVED → COMMERCIALIZED
  → MAINTAINED | RETIRED
```

| State | Entry criterion | Evidence record |
|---|---|---|
| CANDIDATE | Idea recorded in opportunity or asset brief | `TPL-04` (draft) |
| SPECIFIED | Brief complete: objective, audience, scope, sources, reviews needed | Asset brief signed off |
| CREATED | Draft artefact exists with ID + version 0.x | repo path / storage location |
| PROVENANCE CHECKED | Source list, access dates, editions recorded | provenance record `TPL-14` |
| RIGHTS CHECKED | Each third-party element has license/permission evidence | rights checklist `TPL-06` |
| REVIEWED | Editorial + (if religious content) qualified review of exact version | `TPL-09`, `TPL-08` |
| TESTED | Used with consenting adults; feedback documented | experiment/test record `TPL-15` |
| VALIDATED | Defined success measure met with documented limitation | validation report |
| RELEASE APPROVED | Release checklist passed, owner approval recorded | `TPL-18`, `TPL-32` |
| COMMERCIALIZED | Offered/sold under recorded terms | product record, `16-REG-07` |
| MAINTAINED | review date set; corrections tracked | register |
| RETIRED | decision recorded, archive path | `TPL-05` retirement |

**Rule:** no state may be skipped. "Validated" is a gate with evidence, not a label.

## 2. IP creation SOP (SOP-03)

**Purpose:** turn an approved brief into a versioned, provenance-checked asset.  
**Trigger:** an approved asset brief (state SPECIFIED).  
**Owner:** Learning editor / creator.  
**Prerequisites:** brief approved; sources identified; reviewer requirement decided.  
**Steps:**
1. Confirm brief fields (scope, objective, audience, format) — do not expand scope silently.
2. Draft outline; record sources as you go (never after).
3. Draft asset in a working file; apply version `0.1`.
4. Run provenance check: every third-party element listed with source, date, edition, license.
5. Run rights check; if unclear → stop and escalate (`02-IP-04`).
6. Required reviews: editorial; qualified religious review if the asset contains Quran text/reference, tafsir, tajwid, religious guidance; learning-science review if efficacy claims.
7. Editorial/accessibility QA.
8. Learner/usability test where planned.
9. Release decision (`TPL-18`).
**Required evidence:** provenance record, rights checklist, review records, QA checklist.  
**Quality controls:** no unsupported claims; no scripture generated; attribution present.  
**Exceptions:** none for religious content.  
**Approval:** Owner for release; qualified reviewer for accuracy.  
**Records:** register row updated each transition.  
**Review frequency:** annual or on material change.

## 3. IP documentation standard (every asset record)

Required fields (see `16-REG-01`): Asset ID; name; category; description; purpose; audience; creator(s) & contributors; origin (original/third-party/adapted/mixed); source & provenance; ownership status; third-party dependencies; license & permitted uses; review requirements; version; maturity; commercialization status; risk classification; evidence references; approval status; next review date.

## 4. Version control policy

1. Every released asset has an immutable version number and a change history.
2. Major/minor/patch as defined in `02-IP-01` §4.
3. Prior approved versions are retained; never overwrite a released asset in place.
4. Corrections to a released asset are: (a) logged (content correction record), (b) released as a new patch/minor version, (c) accompanied by a note on what changed and why.
5. Withdrawal (takedown) is recorded with date, reason, affected surfaces and whether a replacement exists.
6. Source-of-truth path stored in register; only one canonical working file per asset.
7. Version of the framework (`AVQ-LRN-001`) linked to the assets that depend on it.

## 5. Change control for lifecycle definitions

Lifecycle changes require a decision memo and update of `14-RS-02` gate criteria + `TPL-32` fields.
