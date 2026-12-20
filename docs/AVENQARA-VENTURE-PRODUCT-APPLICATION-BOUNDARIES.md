# AVENQARA — Venture, Product & Application Boundary Architecture
**Version:** 1.0.0 | **Date:** 2026-12-20 | **Status:** Governing architecture decision

> **Controlling principle: AVENQARA is the venture. Products are offers created by the venture. Applications are delivery systems used by selected products. These are related, but they are not interchangeable.**

This document establishes the boundary between the venture, its product portfolio, and its software applications. It governs naming, planning, ownership records, roadmaps, PRDs, metrics, and future repository structure. It does not claim legal ownership, validated demand, learning efficacy, or completed capabilities.

## 1. The three distinct layers

### 1.1 Venture — AVENQARA
**What it is:** The enduring business and operating system that identifies learner problems, develops and governs original learning IP, creates a portfolio of offers, builds distribution, manages trust and rights, and earns sustainable revenue.

**Venture-level responsibilities**
- Mission, positioning, strategic thesis, audience/market choices and business model.
- Portfolio strategy: which problems, learner segments, products and channels to pursue.
- Creation and governance of learning IP, editorial standards, research evidence, rights and provenance.
- Brand, finance, operations, risk, legal/compliance planning and partnerships.
- Distribution and audience development across owned and earned channels.
- Capital/time allocation, stage gates, performance review and go/no-go decisions.

**Venture success is not measured by app feature count.** It is measured by validated learner value, trusted and rights-cleared assets, repeatable distribution, viable offers, sustainable economics and responsible operations.

### 1.2 Products — offers in the AVENQARA portfolio
**What they are:** Discrete, named solutions that serve a defined learner or institutional job and can be understood, acquired, used and evaluated independently.

A product may be a printable/digital kit, workbook, structured self-study program, resource collection, educator toolkit, licensed curriculum package, membership, or software-enabled service. A product does not have to be an app, subscription, or course.

Every product must have its own:
- Product brief and version; target user and job-to-be-done.
- Problem evidence, promise and measurable completion/value outcome.
- Included assets, format, delivery method and support boundary.
- Rights/source ledger and named qualified reviewer where needed.
- Pricing/revenue hypothesis, cost-to-serve and distribution plan.
- Product-specific quality, adoption, completion, satisfaction and commercial metrics.
- Release decision and maintenance/retirement criteria.

**Portfolio rule:** Products are not assumed to exist just because they appear in a roadmap. Each starts as a candidate, passes discovery and validation, and is approved separately.

### 1.3 Applications — software and digital delivery infrastructure
**What they are:** Software systems that support one or more products or internal venture operations. An application is a capability/delivery layer, not the venture itself and not automatically a sellable product.

Application categories:
- **Learner application:** the existing AVENQARA web application, currently a delivery asset for planning, practice, review, progress and resources.
- **Internal venture applications/tools:** future authoring, asset registry, editorial workflow, research, rights management, analytics or operations tools. These are internal capabilities unless separately productized.
- **Partner/educator applications:** possible future tools for educators or institutions; not committed until demand, safeguarding, privacy, support and licensing are validated.

An application needs its own technical architecture, PRD, UX, security/privacy model, data lifecycle, maintenance plan, operating cost and release gate. It must trace back to one or more validated product requirements and venture outcomes.

**Application rule:** Do not build software simply because an idea exists. First determine whether the learner job is better served by a document, physical/printable resource, human-reviewed program, workflow, or software.

## 2. Relationship and hierarchy

The hierarchy is:

**AVENQARA venture**
→ owns strategy, brand governance, IP portfolio, rights, operations, distribution and commercial model  
→ develops **multiple products** for distinct learner/customer jobs  
→ uses **applications and other delivery channels** where they improve the product experience  
→ learns from consented, privacy-respecting evidence and improves the venture's assets and portfolio.

A single product may use multiple delivery channels. A single application may support multiple products. A product may exist without an application. An application may be internal and never become a customer-facing product.

No product or application should redefine the venture's mission or become the sole measure of venture progress.

## 3. Current AVENQARA portfolio map — evidence-labelled

| Layer | Current item | Status | Boundary |
|---|---|---|---|
| Venture | AVENQARA Quran memorization and learning venture | Working venture direction | Market, legal, brand and commercial validation remain open |
| Venture capability | Learning IP Studio / internal authoring capability | Planned operating capability | Not yet a verified, staffed or fully operating studio |
| Venture capability | Knowledge, Rights & Provenance Vault | Governance design + initial register | Not proof of ownership or complete rights clearance |
| Venture capability | Research & Distribution Engine | Planned | Research/distribution evidence and operating cadence still to be built |
| Product | Start/Restart Hifz Kit | Candidate offer | Not approved, authored, reviewed, priced or released |
| Product | Original study-skills guides | Existing content assets reported in repository | Each item needs individual inventory, rights, review and quality status |
| Product | Educator/institution toolkit and licensing | Future hypothesis | Requires separate buyer and delivery validation |
| Application | AVENQARA learner web application | Implemented and deployed per implementation record | Existing delivery asset; not proof of demand, efficacy or commercial readiness |
| Application | Internal IP/asset management workspace | Proposed | Begin with governed documents/registers; software only if justified |
| Application | Educator/institution workspace | Future hypothesis | No build commitment |

This table is a status map, not an ownership certificate or launch approval. See the repository audit, implementation status and IP asset register for evidence and limitations.

## 4. Required documentation separation

Maintain separate source-of-truth documents:

### Venture documents
- Venture Master Charter, strategy, operating model and business model.
- Venture decision register, risk register, finance assumptions and stage gates.
- Brand governance, research strategy, rights policy, distribution strategy and trust policy.
- Venture scorecard: validated learner problems, audience/distribution, portfolio performance, economics, trust and operational health.

### Product documents — one folder/brief per product
- Product brief, customer/job evidence, offer definition and product roadmap.
- Content/asset bill of materials, rights and reviewer evidence.
- Product requirements, delivery format, packaging, pricing and support.
- Product metrics and release/maintenance decisions.

### Application documents — one technical record per application
- Application charter and product-to-application traceability.
- PRD, UX, architecture, data/API, security/privacy, QA and operations.
- Deployment, backup/restore, incident, maintenance and cost records.
- Technical metrics and release/rollback decisions.

A PRD belongs to a specific product/application scope. It must not be used as the venture charter. The venture roadmap must not be reduced to a software backlog.

## 5. Governance rules for future work
1. Every initiative must be tagged **VENTURE**, **PRODUCT**, **APPLICATION**, or **SHARED CAPABILITY** before work starts.
2. Every product must identify the venture objective it supports; every application feature must trace to a product or approved internal capability.
3. Never report application implementation as product-market validation, learning efficacy, revenue, or venture maturity.
4. Never report a planned product, studio, vault, channel or partnership as operational until evidence confirms it.
5. Keep product assets, software code, brand assets, third-party content and personal data in distinct rights/data categories.
6. Learner personal data is protected data—not an IP asset, content inventory item for resale, or monetization pool.
7. No paid services, APIs, credits, actors, ads, domains, contractors or publishing without explicit approval.
8. No production deployment, migration, database mutation, payment enablement or data-collection expansion without backup/risk review and explicit approval.
9. Quran text, translations, tafsir, audio and religious guidance require source/rights checks and qualified review; AI is not a religious authority.
10. A product/application may be paused or retired without dissolving or redefining the venture.

## 6. Work intake template
For every new request, record:
- **Layer:** venture / product / application / shared capability.
- **Objective:** what venture outcome does it support?
- **User/customer:** who benefits or buys?
- **Evidence:** fact / observed problem / hypothesis / proposal.
- **Asset created or changed:** exact asset IDs and versions.
- **Dependencies:** rights, source, expert review, privacy, security, technology, distribution.
- **Success measure:** what evidence would demonstrate value?
- **Cost and approval:** Rp0-first; identify any paid dependency before use.
- **Gate:** discovery / design / review / test / validation / release approval / maintenance.

## 7. Immediate sequencing
1. **Venture:** finish the venture architecture, asset inventory, claims/rights governance, learner discovery and market evidence.
2. **Product:** validate one urgent learner problem and define one first offer. The Start/Restart Hifz Kit remains a candidate, not a locked product.
3. **Application:** audit and maintain the existing learner application against actual user needs, privacy, accessibility, security, backup/restore and product traceability. Freeze feature expansion until a justified product requirement exists.
4. **Commercialization:** test distribution and willingness to pay only after the offer is useful, rights-cleared and reviewed.
5. **Scale:** add additional products, educator/institution offers or software surfaces only when evidence and operating capacity justify them.

## 8. Governing decision
The venture is the primary unit of strategy and execution. The product portfolio is the unit of customer value and commercialization. Applications are enabling delivery/operating systems. Future plans, status reports and repository work must preserve this distinction.
