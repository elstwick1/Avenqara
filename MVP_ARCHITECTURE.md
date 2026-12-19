# Architecture and Design — AVENQARA

## Source and decisions
Based on the complete README and 31 files under `docs/` on Avenqara/main (venture strategy, operating model, research, PRD, architecture, data/API, learning framework/IP, UX, editorial/operations, privacy, metrics, risk, roadmap, monetization and governance). The repo is a documentation baseline only, not evidence of user validation, legal clearance, approved curriculum, Quran source rights, or production readiness.

## Style selection
- A. **Editorial learning journal / quiet publishing** — probability 0.074
- B. Contemporary product studio with restrained botanical color — probability 0.063
- C. Minimal classroom workbook with neutral grayscale — probability 0.058

Chosen A to honor the venture's premium, calm, respectful publishing aesthetic. Brand essence: a thoughtful learning companion for an adult learner's start/restart journey; warm, deliberate, trustworthy. Signature brand color is deep forest green; ivory paper, muted brass, fine rules and measured geometric arch/grid motifs suggest structure without copying calligraphy or reproducing sacred text. No stock-photo or AI scripture assets.

Typography: Georgia/serif display headings paired with platform system sans-serif for UI/body; no remote font loads, keeping assets local and avoiding requests to font providers. Indonesian first, generous line height and readable measure. Interface uses semantic HTML, fluid spacing, focus indicators, reduced-motion support and mobile breakpoints. Navigation and controls remain usable by keyboard and touch.

Voice: supportive, practical and non-shaming. Examples: “Mulai kembali, setenang ritmemu.” “Satu sesi adalah langkah, bukan ukuran hafalan.” Avoid guarantees and spiritual pressure.

Wordmark concept: uppercase AVENQARA editorial serif wordmark with a small, simple outlined compass/arch mark; CSS/vector geometry only, never sacred calligraphy.

## Architecture
- Vite + React + TypeScript static single-page app, mobile-first Indonesian interface.
- No app-owned server, managed DB, auth, analytics, external API, AI, audio capture, payment, or data transfer. Platform site analytics is disabled; the platform badge cannot be hidden on the current plan, so associated third-party scripts may remain and zero tracking cannot be guaranteed.
- Explicit application route table in `public/manus-routes.json`; browser-history navigation and standard deep-link fallback from Vite.
- State in versioned `localStorage` via a small domain/persistence module; no sensitive profile fields. Users can export/delete it. Browser storage is not secure account storage, cloud backup or multi-user separation.
- Fictional seed tasks and learning-resource records contain no Quran text/references. Editorial publication states are simulated metadata only and cannot constitute actual qualified review.
- Local-only admin screens simulate editor workflows; there is no authorization boundary or shared content persistence.
- Core data entities: Preferences (goal, learner stage, minutes, days); Plan (pace, status, generated daily tasks); Session (date, task type, completion, optional local note); ReviewItem (due date/state); LearningAsset (fictional educational copy, version, provenance/reviewer/license state); local audit records.

## Trade-offs and deferred decisions
Repository suggests Cloudflare Workers/Hono/Zod + D1 as a candidate, but this prototype uses zero-backend browser state to avoid credentials, charges, collecting personal learning data, or shared production data. A production decision must separately approve and implement authentication/authorization, database isolation, transport/security controls, rate limits, migrations/backups, audit access, sync, privacy retention, export/deletion workflow and jurisdictional review. Verified Quran source, edition/riwayah, licensing and educator approval are blockers before displaying any sacred content or religious instruction. Audience, pedagogy, effectiveness and first paid offer are unvalidated. AVENQARA brand is not cleared. Checkout/billing, reminders, child/family, educator/institution multi-tenant access, user accounts, recitation audio and AI are out of scope.

## Stack and serving
Node.js / pnpm; React 18; Vite; TypeScript; Vitest for core schedule and storage logic. Static dev server on port 3000. No environment variables are required; `.env.example` documents intentionally unconfigured future integrations. No API secrets.

## Risk boundary
Browser storage is readable by anyone with access to the browser/device; avoid sensitive reflections and shared/public devices. Do not use for minors or multiple learners on one device. Preview only—not a hardened public production product. Site analytics is disabled, but the visible platform badge may retain associated scripts; do not assume the preview has zero third-party processing. Demo content must not be mistaken for religiously reviewed material. No claims that a button has sent, synced, paid, or contacted anyone unless the browser has actually initiated a mail client.
