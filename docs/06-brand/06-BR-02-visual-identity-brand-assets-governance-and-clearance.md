# AVENQARA — Visual Identity Requirements, Brand Assets, Governance, Naming & Clearance

**Document ID:** AVQ-DOC-BR-02 · **Version:** 1.0 · **Status:** Canonical · **Owner:** Brand & Distribution · **Last reviewed:** 2026-12-20  
**Purpose:** Define visual identity requirements, brand asset recording, governance, naming clearance procedure and brand quality review.  
**Scope:** Brand assets and public brand surfaces.  
**Related:** `06-BR-01`, `02-IP-03`, `16-REG-11`, `12-TQ-01`  
**Review frequency:** Quarterly · **Change history:** 1.0 — 2026-12-20 initial issue.

## 1. Visual identity requirements (design constraints, not a finished identity)

| Element | Requirement |
|---|---|
| Feel | calm, contemporary, respectful, trustworthy; low visual noise |
| Colour | restrained palette; sufficient contrast for WCAG AA; colour never the sole meaning cue |
| Type | legible body ≥16px digital; clear hierarchy; Arabic and Latin pair tested separately |
| Arabic | no decorative use of Quranic text as a logo or background; Arabic UI separate from styling |
| Iconography | simple, non-figurative where religious sensitivity applies; no prophetic/religious imagery |
| Motion | minimal; no urgency, no streak flames, no countdowns |
| Layout | mobile-first; generous whitespace; printable equivalents |
| Accessibility | keyboard, screen reader, zoom 200%, RTL layouts, colour-blind safe |
| Prohibited | images of sacred sites as marketing tool, calligraphic scripture decoration, claims of sanctity |

A visual system is **not** to be finalised before name clearance (D-007) — work stays at concept/token level.

## 2. Brand asset register (`16-REG-11`)

Record per asset: Brand asset ID (`AVQ-BRD-NNN`), name, type (name/wordmark/logo/palette/type/template/icon set/domain/handle), file path, creator, origin (original/licensed/third-party), license & permitted use, version, clearance status, approval, next review.

Current known brand items (from the asset register): AVQ-BRD-001 AVENQARA name (candidate), plus concept design tokens in code (`src/client/styles.css`). Logo/wordmark: none recorded.

## 3. Brand governance

- The Owner approves any public brand use; distribution follows `07-DA-*`.
- No third-party logo, institutional mark or scholar name may be used without written permission recorded in `16-REG-03`.
- Partners may use AVENQARA name only under a written agreement stating scope (see licensing in `02-IP-04`).
- Misuse (e.g. presenting AVENQARA as a religious authority) is corrected via incident procedure.

## 4. Naming & clearance procedure

**Purpose:** avoid investing in a name that cannot be used.
**Trigger:** naming a venture, product, program or asset for public use.
**Owner:** Owner (Brand).
**Steps:**
1. Shortlist 3–5 candidate names; record rationale.
2. Free checks: web/social handle availability, domain search (view only), general web search for conflicts.
3. Search trademark records: Indonesia (PDKI/DJKI) and WIPO Global Brand Database — record what was searched and date. **This is a screening, not legal advice.**
4. Record results in `16-REG-11` and as an evidence record; mark status: `uncleared / screening done / legal advice pending / cleared for use`.
5. Any paid search, filing or purchase → Owner approval and budget (reserved approval).
6. Only after `screening done` may the name be used informally; only after `cleared for use` (with legal advice where appropriate) may it be used on paid/public commercial surfaces.
**Rule:** never claim "trademarked", "registered" or "protected".

## 5. Brand claims & public communications policy

See `12-TQ-01` (claims) and `16-REG-08` (public claims register). Every public claim about effectiveness, review, authority, ownership or approval must be entered in the register with its evidence and permitted wording before publication.

## 6. Brand quality review

| Check | Frequency |
|---|---|
| Tone and voice in published content | each release (editorial review) |
| Consistent naming/product references | each release |
| Claims register alignment | each release |
| Visual accessibility | each template change |
| Clearance status of name/logo | before any public investment, then quarterly |

## 7. Brand asset change control

Changes to logo/palette/type → version bump in `16-REG-11`, update of tokens in code (application change, `11-AT-03` §3), and re-check of accessibility.
