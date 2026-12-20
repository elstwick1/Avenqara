# AVENQARA — Venture Master Charter
**Status:** Master working charter · **Version:** 1.2 · **Stage:** Venture architecture + existing application baseline + discovery and IP validation

## 1. Mandate
AVENQARA is a Quran memorization and learning venture. It creates and governs original learning IP, develops a portfolio of customer-facing products, builds trusted distribution, and uses software and other channels to deliver value. It is not defined by one app, one product, a tutoring service, or a content channel.

## 2. North Star
Help learners start or restart Quran memorization, build a sustainable practice, review what they have learned, and retain it over time through clear learning pathways, trustworthy references, practical tools, and qualified human oversight where required.

## 3. Strategic thesis
Research learner needs → develop and review original learning IP → validate focused offers → distribute useful education and products → use software where it improves delivery → develop recurring, educator or institutional models only when evidence supports them.

This is a sequence of hypotheses, not a promise that every layer will be built.

## 4. The governing distinction: venture, product, application
- **Venture — AVENQARA:** the enduring business, strategy, IP portfolio, brand governance, research, distribution, operations, risk, economics and portfolio decisions.
- **Products:** distinct offers that solve defined learner or institutional jobs. Examples may include a printable/digital kit, workbook, self-study program, educator toolkit, licensed curriculum or software-enabled membership. Each requires its own evidence, product brief, rights/review record, delivery and support model, metrics and release decision.
- **Applications:** software used to deliver one or more products or operate the venture. The existing learner web application is a delivery asset, not the venture itself and not proof of product-market fit. Internal tools and future educator/institution applications remain proposed unless verified.

A product may exist without an app. An app may support several products. An internal application need not be sold. A PRD defines a product/application scope; it does not replace the venture charter. See [Venture, Product & Application Boundary Architecture](AVENQARA-VENTURE-PRODUCT-APPLICATION-BOUNDARIES.md).

## 5. Scope boundaries
**In scope:** learner research, pedagogy design, original learning materials, verified source catalog, digital workbooks/planners, content distribution, product requirements, privacy-conscious software, educator workflows, licensing model, portfolio and business operations.

**Out of scope until separately approved:** native apps, large-scale AI recitation scoring, open social network, marketplace, live coaching operation, child-directed product, institutional deployment, payment integration, paid ads, paid APIs, production infrastructure changes.

## 6. Principles
1. Learner outcomes before feature count.
2. Accuracy and trust before automation.
3. Small validated releases before broad platform construction.
4. Respectful, non-shaming learning design.
5. Privacy by default; collect the minimum data.
6. Human scholarly/educator review for religious content and recitation judgments.
7. Rp0-first; Cloudflare/BYOK-first; no paid resource without explicit approval.
8. Evidence-labelled decisions: fact, observation, hypothesis, proposal, or locked decision.
9. Build reusable IP and distribution, not dependence on manual service delivery.
10. Never imply that the Quran or abstract methods are owned intellectual property.
11. Do not confuse venture progress with product launches or application features shipped.
12. Separate venture, product and application roadmaps, budgets, metrics and approval gates.

## 7. Initial segment hypothesis
Research adult beginners, adults restarting memorization, and busy adults first. This is not a validated segment. Children, families, teachers, pesantren, masjid, and institutions are later research segments and require separate safeguarding and buying-process analysis.

## 8. Venture outcomes
- Learner: clear next step, realistic practice, review habit, confidence, retention.
- Venture: repeatable acquisition, useful product portfolio, sustainable contribution margin, trusted brand and durable original assets.
- Educator: transparent content provenance, review controls, and practical support tools.
- Institution: measurable program operations without intrusive surveillance.

## 9. Stage gates
No product release decision until: problem evidence exists; a segment is selected; a first offer is tested; learning content is reviewed; privacy and rights are assessed; cost and operating model are understood. No application build/expansion decision until a product or internal capability requirement justifies it. Production launch requires separate explicit approval.

## 10. Current truth (2026-12-20)
The repository contains an implemented React/Vite learner application, Hono Worker API, and SQLite-backed Durable Object deployment as documented in `docs/IMPLEMENTATION_STATUS.md`. The venture itself remains unvalidated: target segment, learning framework, curriculum, market demand, offer, brand clearance, rights ownership, legal readiness, and learning outcomes are not established. The application is an existing delivery asset; it does not prove the learning method or business model. Use `docs/AVENQARA-REPOSITORY-IP-FIRST-AUDIT-2026-12-20.md` as the current reconciliation record and the boundary architecture as the governing separation between venture, product and application.
