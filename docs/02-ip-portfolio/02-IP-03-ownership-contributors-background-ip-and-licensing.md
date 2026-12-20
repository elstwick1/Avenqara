# AVENQARA — Ownership, Contributors, Background IP, Third-Party Rights, Provenance & Licensing

**Document ID:** AVQ-DOC-IP-03 · **Version:** 1.0 · **Status:** Canonical (extends `AVENQARA-CONTENT-RIGHTS-PROVENANCE-GOVERNANCE.md`) · **Owner:** IP & Rights Steward · **Last reviewed:** 2026-12-20  
**Purpose:** Define how ownership, contributors, background IP, third-party rights, provenance and licensing are recorded and governed.  
**Scope:** All assets. Not legal advice; legal questions go to `16-REG-10` Legal Verification Register.  
**Related:** `02-IP-01`, `02-IP-02`, `AVENQARA-IP-ASSET-REGISTER.md`, `16-REG-01..03`, `TPL-06`, `TPL-07`  
**Review frequency:** Quarterly · **Change history:** 1.0 — 2026-12-20 initial issue.

## 1. Ownership principles

1. **Record, don't assert.** The register records the claimed origin and the evidence held. It is not proof of legal ownership.
2. **Ownership status vocabulary:** `internal-origin claimed` · `third-party` · `mixed/adapted` · `permission documented` · `license verified` · `public domain` · `unknown` · `disputed`. Never leave blank; unknown is a valid value.
3. **Copyright protects expression, not ideas.** AVENQARA claims original expression; abstract methods, facts and religious practice are not claimed.
4. **Quran text is not venture-owned IP.** Translations, tafsir, recitation audio, fonts, images and datasets carry their own rights.
5. **No ownership claim without a contributor record** for each person who materially authored part of the asset (`16-REG-02`).
6. **Learner personal data is never an IP asset** — it is protected personal data, processed only for stated purposes.

## 2. Contributor register (who contributed what)

Every material contributor (owner, educator, reviewer, designer, developer, editor, translator) requires a record (`TPL-07`) with:

- Name/handle; role; scope of contribution; dates; assets affected; commit/version references.
- Basis of contribution: employee / contractor / volunteer / collaborator / reviewer.
- Agreement status: written agreement on file? (yes/no/unknown); ownership or license of created work; moral-rights handling; attribution.
- Background IP declared by the contributor; confidentiality obligations.
- Evidence reference.

**Rule:** an asset whose contributor agreement status is `unknown` stays below `RIGHTS CHECKED` and cannot be commercially released.

## 3. Background IP register

Background IP = pre-existing material a contributor brings in (previous works, templates, code, photos, personal notes). Record in `16-REG-02` §B:
- Description; owner; how used in AVENQARA assets; permission basis; restrictions; evidence.

No background IP may be incorporated without a recorded permission or license.

## 4. Third-party rights register

For every third-party element (Quran source edition, translation, tafsir, recitation audio, font, icon, image, illustration, dataset, open-source package, template) record in `16-REG-03`:
- Element; origin/publisher; edition/version; source URL; date accessed; license name and a copy/reference of the terms; allowed uses (display/copy/modify/distribute/commercial/sublicense); attribution requirement; territory; term/expiry; restrictions; intended AVENQARA use; status (`unknown`/`under review`/`cleared for defined use`/`rejected`/`expired`); evidence link; next review.

**Rules:**
- A free download or public URL does not grant reuse rights.
- A license label typed into a field is not evidence — attach the terms/reference.
- Open-source dependencies: produce a dependency list with licenses before any commercial distribution.
- If unclear: do not publish; replace or seek qualified legal advice.

## 5. Source & provenance register

Every source used in an asset: source ID, type (scripture edition / scholarly / book / article / dataset / interview), publisher, edition/version, access date, exact locator (page/verse/section), how it was used (quote/paraphrase/fact), and the asset versions in which it appears.

**For Quran references:** a dedicated allowed-reference record is required *before* any verse is shown: edition, riwayah (if applicable), verification method, rights/license of text rendering, and a qualified reviewer sign-off. Until then, the application must not display verse text (current state: none stored — see `CANONICAL-STATUS.md`).

## 6. License management framework

| License state | Meaning | Release allowed? |
|---|---|---|
| `unknown` | no evidence | No |
| `under review` | evidence being gathered | No |
| `cleared for defined use` | terms cover the stated use | Yes, only for that defined use |
| `rejected` | terms do not permit intended use | No |
| `expired` | term ended / review lapsed | No — re-check |

License record must hold: license ID, rights holder, permitted use, territory, term, attribution, modification rights, sublicense rights, and a link to the saved terms. Review on: source change, new use, new territory, new commercial model, expiry date.

## 7. Licensing framework (outbound)

AVENQARA may license only assets that reached `RELEASE APPROVED` and have clear contributor consent for sublicensing. An outbound license record states: asset IDs + versions, licensee, permitted use, territory, term, exclusivity (normally none), fee, attribution, restrictions (no claiming ownership, no modification of religious content), termination, and dispute handling. Legal review required before signing.

## 8. Provenance correction & takedown

Use the correction procedure in `AVENQARA-CONTENT-RIGHTS-PROVENANCE-GOVERNANCE.md` §8 and `10-VO-02` SOP-14: detect → restrict → verify → correct/replace/permission → notify where appropriate → record → re-release only through gates.
