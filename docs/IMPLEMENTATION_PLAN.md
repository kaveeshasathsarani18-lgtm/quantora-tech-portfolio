# Implementation Plan
## Quantora Tech — Portfolio Website

| Field | Value |
|---|---|
| Document | Implementation Plan v1.0 (Draft) |
| Date | 2026-12-11 |
| Status | Pending stakeholder review & approval |

---

## 1. Delivery Approach

- **Method:** phased, incremental delivery with review gates.
- **Principle:** plan → approve → implement → verify → deploy.
- **Rule:** no application code before architecture approval; no fabricated content.

## 2. Phases & Roadmap

### Phase 0 — Discovery & Planning (Current)
**Goal:** align on requirements, architecture, and content.

**Tasks:**
- [x] Inspect workspace.
- [x] Analyze business/technical requirements.
- [x] Identify missing information and open questions.
- [x] Draft SRS, Architecture, Tech Stack, Implementation Plan.
- [ ] Founder reviews docs and answers open questions.
- [ ] Founder approves architecture and MVP scope.

**Exit criteria:** approved docs + confirmed MVP content list.

---

### Phase 1 — Project Setup & Design Foundation
**Goal:** create a clean, maintainable frontend foundation.

**Tasks:**
- Initialize Vite + React + TypeScript project.
- Configure Tailwind CSS, PostCSS, ESLint, Prettier.
- Add base project structure (`components`, `sections`, `layout`, `data`, `types`, `hooks`, `lib`).
- Define design tokens (colors, typography, spacing, container widths) for dark charcoal + purple/blue theme.
- Add global styles, font loading, and base layout shell.
- Set up `.env.example`, `.gitignore`, README.

**Deliverables:** runnable local app skeleton with theme foundation.

**Exit criteria:** `npm run dev` works; lint/typecheck pass; layout shell renders.

---

### Phase 2 — Core Content & Section Implementation
**Goal:** build all required sections with approved content.

**Tasks:**
- Implement Header (responsive nav, mobile menu, active section link).
- Implement Hero (brand, tagline, title, CTAs).
- Implement About (approved bio, focus areas, optional photo).
- Implement Skills (typed categorized data, scannable UI).
- Implement Experience (timeline/cards; Sherpa Spatial entry with approved non-confidential details).
- Implement Projects (interactive cards; DocuMind AI featured, honest "In Development" status).
- Implement Services (approved service cards + CTA).
- Implement Contact (social links + mailto/form based on decision).
- Implement Footer.

**Deliverables:** complete MVP content sections.

**Exit criteria:** all 7 sections present, responsive, content owner-approved.

---

### Phase 3 — Polish, Accessibility & SEO
**Goal:** production-quality UX and quality baseline.

**Tasks:**
- Add subtle Framer Motion reveals/hovers with `prefers-reduced-motion` support.
- Accessibility pass: semantic landmarks, heading order, keyboard nav, focus states, contrast, labels, alt text, skip link.
- SEO pass: title/meta, Open Graph/Twitter tags, favicon, sitemap, robots.
- Performance pass: image optimization, font optimization, bundle review, remove unused deps.
- Cross-browser/responsive QA (Chrome, Edge, Firefox, Safari; mobile/tablet/desktop).

**Deliverables:** polished, accessible, SEO-ready site.

**Exit criteria:** Lighthouse targets met or deviations documented; manual QA checklist passed.

---

### Phase 4 — Deployment & Handover
**Goal:** publish and document.

**Tasks:**
- Create GitHub repository and push code (only when requested/approved).
- Connect repo to Vercel; configure build settings.
- Configure environment variables (if form service used).
- Verify production deployment and contact flow end-to-end.
- Add custom domain (if available).
- Final content/QA review with founder.

**Deliverables:** live production URL + deployment notes.

**Exit criteria:** production site live on HTTPS; contact path verified; owner sign-off.

---

### Phase 5 — Post-MVP Enhancements (Optional / Future)
Only after MVP approval and based on real need:
- Project case-study pages (React Router + typed/MDX content).
- Blog/writing section.
- Downloadable CV.
- Testimonials section.
- Privacy-friendly analytics.
- Contact backend (Vercel function or FastAPI) if needed.
- PostgreSQL/CMS only for real dynamic content requirements.

## 3. Suggested Milestone Timeline (Indicative)

| Milestone | Estimate | Depends On |
|---|---|---|
| Phase 0: Planning & approval | 1–2 days | Founder answers/approval |
| Phase 1: Setup & foundation | 0.5–1 day | Phase 0 |
| Phase 2: Sections & content | 1–2 days | Content provided |
| Phase 3: Polish/QA/SEO | 0.5–1 day | Phase 2 |
| Phase 4: Deploy | 0.5 day | Phase 3 + GitHub/Vercel access |
| **MVP total (after approval)** | **~3–5 working days** | Content readiness |

*Estimates assume content/assets are available; delays mainly come from content approvals.*

## 4. Roles & Responsibilities

| Role | Responsibilities |
|---|---|
| Founder (Kaveesha) | Provide/approve content, answer open questions, review milestones, approve deployment |
| Architect/PM (planning) | Requirements, architecture, roadmap, risk control |
| Developer (implementation) | Build, test, deploy per approved plan |
| QA (shared) | Accessibility, responsive, performance, content accuracy checks |

## 5. Risks & Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Missing content/assets | Delays sections | Use clearly marked placeholders only in dev; publish only approved content |
| Overclaiming experience | Credibility/trust risk | Strict factual review; owner approval for all copy |
| Scope creep (backend/DB/blog) | Delay/cost | MVP-first rule; add infra only for approved needs |
| Contact form spam/config issues | Missed leads | Use trusted form service + mailto fallback; test end-to-end |
| Animation performance/accessibility | Poor UX | Subtle motion only; respect `prefers-reduced-motion` |
| Confidential employer info leakage | Professional risk | Publish only high-level, non-confidential experience summary |

## 6. Definition of Done (MVP)

- Approved SRS/architecture followed.
- All 7 sections live with approved content.
- Responsive + accessible baseline passed.
- DocuMind AI listed honestly as in development.
- Contact path verified.
- Lint/typecheck/build pass.
- Deployed on Vercel (HTTPS).
- No secrets, no confidential info, no fabricated claims.

## 7. Immediate Next Actions (Requires Founder Input)

1. Answer the open questions in `docs/SRS.md` (Section 8).
2. Provide/confirm DocuMind AI details and any other projects.
3. Provide/confirm services and contact details.
4. Review and approve `docs/ARCHITECTURE.md` and `docs/TECH_STACK.md`.
5. Confirm: proceed with **static frontend-only MVP (no FastAPI, no PostgreSQL)**?

**Implementation will start only after your review and approval.**