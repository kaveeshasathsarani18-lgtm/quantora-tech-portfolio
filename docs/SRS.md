# Software Requirements Specification (SRS)
## Quantora Tech — Personal Technology Portfolio Website

| Field | Value |
|---|---|
| Document | SRS v1.0 (Draft) |
| Project | Quantora Tech Portfolio Website |
| Date | 2026-12-11 |
| Prepared by | Software Architecture / Product Planning |
| Status | Pending stakeholder review & approval |

---

## 1. Purpose

This document defines the business, functional, and non-functional requirements for the **Quantora Tech** portfolio website. It serves as the baseline for architecture, design, implementation, and acceptance.

## 2. Project Overview

### 2.1 Brand Identity
- **Brand Name:** Quantora Tech
- **Tagline:** Engineering Intelligence. Building Possibilities.
- **Brand Focus:** Data Engineering, AI Automation, Software Development, Intelligent Business Solutions
- **Founder:** Kaveesha Sathsarani
- **Professional Title:** Data Engineer | AI Automation Developer

### 2.2 Business Objectives
The website shall:
1. Establish a professional technology brand presence for Quantora Tech.
2. Showcase technical capabilities, professional experience, and software projects.
3. Attract international freelance clients.
4. Connect with recruiters and technology companies.
5. Present completed and ongoing projects credibly.
6. Build credibility in Data Engineering and AI development.

### 2.3 Target Audience
- International freelance clients seeking data/AI/software services.
- Recruiters and hiring managers in technology companies.
- Potential collaborators and professional network contacts.

### 2.4 Success Criteria (Measurable)
- Website is publicly deployed on a custom or platform domain with HTTPS.
- All 7 required sections are present with approved content.
- Lighthouse (mobile): Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 90 (targets; validated at release).
- Responsive and usable on common desktop, tablet, and mobile viewports.
- Contact pathway works (verified end-to-end test).
- No fabricated claims, confidential employer data, or exposed secrets.

## 3. Scope

### 3.1 In Scope (Initial Release — MVP)
- Responsive single-page portfolio website with section-based navigation.
- Sections: Home, About Me, Technical Skills, Professional Experience, Featured Projects, Services, Contact.
- Premium dark-theme UI with purple/blue accents, subtle animations, and interactive project cards.
- Project detail presentation for featured projects (at minimum: DocuMind AI).
- SEO fundamentals (metadata, Open Graph, sitemap, robots, semantic HTML).
- Accessible, performant static frontend deployment on Vercel.
- Contact method (mailto and/or third-party form service — to be confirmed).

### 3.2 Out of Scope (Initial Release)
- User authentication, admin dashboard, or CMS.
- Custom backend/API server and database-hosted content.
- Blog engine, comments, or newsletter (can be Phase 2).
- Payment processing, booking system, or client portal.
- Multi-language/i18n (unless requested later).
- Native mobile application.

### 3.3 Assumptions
- Content (bio text, project details, contact links, photo/logo, service descriptions) will be provided/approved by the founder.
- Initial release is content-driven and can be served as a static site.
- Free-tier-compatible services are preferred.
- No confidential or proprietary employer information will be published.
- "DocuMind AI" is in development; its status will be labeled honestly (e.g., "In Development").

### 3.4 Constraints
- No exaggeration of experience or unverified expertise claims.
- No unnecessary infrastructure (no backend/DB unless justified).
- Must work on modern evergreen browsers (latest Chrome, Edge, Firefox, Safari).
- Budget: free-tier friendly for hosting and supporting services.

## 4. Stakeholders

| Role | Responsibility |
|---|---|
| Kaveesha Sathsarani (Founder/Owner) | Content owner, approvals, final decisions |
| End Users (Clients/Recruiters) | Consume content, evaluate credibility, initiate contact |
| Development (AI-assisted engineering) | Design, implement, test, deploy |

## 5. Functional Requirements

### 5.1 Global / Layout
- **FR-G1:** The site shall display a persistent navigation (header) with links to all main sections.
- **FR-G2:** Navigation shall support smooth scrolling to sections and indicate the active section.
- **FR-G3:** The site shall include a footer with brand name, tagline, copyright, and key links/socials (as provided).
- **FR-G4:** The site shall be fully responsive across mobile (≥320px), tablet, and desktop breakpoints.
- **FR-G5:** The site shall support keyboard navigation and visible focus states.

### 5.2 Home (Hero)
- **FR-H1:** Display brand name "Quantora Tech", tagline "Engineering Intelligence. Building Possibilities.", founder name, and professional title.
- **FR-H2:** Provide primary CTAs (e.g., "View Projects", "Contact Me") — exact labels to be confirmed.
- **FR-H3:** Include subtle, performance-safe visual/animation treatment consistent with premium tech aesthetic.
- **FR-H4:** Hero content shall be readable and meaningful without animation.

### 5.3 About Me
- **FR-A1:** Present a professional bio provided/approved by the founder.
- **FR-A2:** Reflect background accurately: Data Science undergraduate; ~1 year professional experience as a Data Engineer at Sherpa Spatial; geospatial/spatial data-related work (non-confidential, high-level).
- **FR-A3:** Optionally display a professional photo/avatar if provided.
- **FR-A4:** Include areas of focus (Data Engineering, AI Automation, Software Development) without overstating expertise.

### 5.4 Technical Skills
- **FR-S1:** Display skills grouped by category (e.g., Languages, Data Engineering, AI/ML, Databases, Tools/Platforms).
- **FR-S2:** Only list technologies the founder approves for public display; do not imply proficiency levels beyond what is approved.
- **FR-S3:** Skills shall be easy to scan (grid/cards/tags) and accessible.

### 5.5 Professional Experience
- **FR-E1:** Display experience entries with role, company, period, and high-level responsibilities/summary.
- **FR-E2:** Include Sherpa Spatial — Data Engineer (~1 year) with approved, non-confidential description.
- **FR-E3:** Do not include confidential employer data, internal metrics, or proprietary project details.
- **FR-E4:** Support adding future entries without layout rework (data-driven).

### 5.6 Featured Projects
- **FR-P1:** Display featured projects as interactive cards (title, short description, tech stack, status, links).
- **FR-P2:** Include **DocuMind AI** as the first featured project, marked as "In Development" (or approved status).
- **FR-P3:** Each project card shall support links to GitHub/demo/case study when available; hide unavailable links gracefully.
- **FR-P4:** Project content must be factual and approved (no fabricated results/clients/metrics).
- **FR-P5:** The design shall support adding more projects via a data file/config without code restructuring.

### 5.7 Services
- **FR-SV1:** List freelance/professional services offered by Quantora Tech.
- **FR-SV2:** Each service shall have a name, short description, and relevant focus area.
- **FR-SV3:** Include a CTA to contact for service inquiries.
- **FR-SV4:** Service claims must be realistic and aligned with stated capabilities.

### 5.8 Contact
- **FR-C1:** Provide at least one working contact method (email/LinkedIn/GitHub as provided).
- **FR-C2:** Provide a contact form (name, email, message) **if** a free-tier form delivery mechanism is approved; otherwise use mailto/social links.
- **FR-C3:** Form shall validate inputs client-side and show clear success/error states.
- **FR-C4:** No secrets (API keys) shall be exposed in client-side code; use environment-safe/public-form-key patterns or serverless proxy if needed.
- **FR-C5:** Display professional social links (GitHub, LinkedIn, etc.) as provided.

## 6. Non-Functional Requirements

### 6.1 Performance
- **NFR-P1:** Initial page load optimized (image optimization, code splitting where beneficial, minimal JS).
- **NFR-P2:** Animations shall be subtle, GPU-friendly, and respect `prefers-reduced-motion`.
- **NFR-P3:** Avoid heavy third-party scripts; use free-tier-friendly, lightweight dependencies.

### 6.2 Accessibility (WCAG 2.1 AA target)
- **NFR-A1:** Semantic HTML structure (landmarks, headings hierarchy).
- **NFR-A2:** Sufficient color contrast for dark theme (text and interactive elements).
- **NFR-A3:** Keyboard operable controls, visible focus, skip-to-content link.
- **NFR-A4:** Images have meaningful alt text; decorative images marked appropriately.
- **NFR-A5:** Forms have labels, errors, and accessible names.

### 6.3 Security & Privacy
- **NFR-S1:** HTTPS only (handled by Vercel).
- **NFR-S2:** No secrets/keys committed to repository; use `.env` and platform env vars for any config.
- **NFR-S3:** No collection of personal data beyond what the user submits via contact; include a minimal privacy note if a form is used.
- **NFR-S4:** Dependencies kept minimal and auditable.

### 6.4 Maintainability & Scalability
- **NFR-M1:** Content (projects, skills, services, experience) managed via typed data files to allow updates without layout changes.
- **NFR-M2:** Component-based architecture with clear separation of UI, data, and utilities.
- **NFR-M3:** TypeScript strict mode; lint/format rules enforced.
- **NFR-M4:** Structure supports future addition of project detail pages, blog, or backend without full rewrite.

### 6.5 SEO & Discoverability
- **NFR-SEO1:** Unique title/meta description, Open Graph/Twitter meta, canonical URL.
- **NFR-SEO2:** Sitemap and robots.txt.
- **NFR-SEO3:** Semantic content and crawlable links.

### 6.6 Reliability & Deployment
- **NFR-D1:** Deployed on Vercel with GitHub integration; preview deployments for PRs.
- **NFR-D2:** No runtime dependency on a self-hosted backend for core content.

## 7. Content Requirements (Owner-Provided)

The following content must be provided/approved by the founder before implementation of the relevant section:

| Item | Status |
|---|---|
| Professional bio (short + long) | Required |
| Professional photo/headshot (optional) | TBD |
| Logo / brand mark (or approve typographic logo) | TBD |
| Contact email, LinkedIn, GitHub, other socials | Required |
| Sherpa Spatial role details (dates, approved responsibilities) | Required |
| Education details | TBD |
| DocuMind AI description, features, tech, links, image | Required |
| Additional projects (if any) | TBD |
| Services list and descriptions | Required |
| CV/Resume PDF link (optional) | TBD |
| Domain name | TBD |

## 8. Open Questions / Missing Information

The following information is needed to finalize requirements and content:

1. **Contact & socials:** What email, LinkedIn URL, GitHub URL, and location (city/country or "Remote") should be displayed? Phone number?
2. **Brand assets:** Do you have a logo and professional photo? If not, should we use a typographic wordmark and an avatar/illustration placeholder?
3. **Bio & voice:** Should the site use first person ("I build...") or brand voice ("Quantora Tech builds...")? Please provide a short bio (2-3 sentences).
4. **Experience details:** Exact title, employment dates (month/year), and 3–5 high-level, non-confidential responsibilities/achievements you approve for publishing for Sherpa Spatial. Any other roles, education, or certifications to list?
5. **DocuMind AI:** One-line description, problem it solves, key features, tech stack, current status, and any links (GitHub/demo/screenshots). What can be shown publicly while it's in development?
6. **Other projects:** Any other projects to feature at launch (academic, personal, open-source)? Provide name, description, tech, and links.
7. **Services:** Which specific services do you want to offer at launch (e.g., data pipeline development, data warehousing, dashboards/BI, AI automation, ML prototypes, web app development)? Target client type?
8. **Contact form:** Do you want a working form that delivers messages to your email? If yes, do you prefer a no-backend service (e.g., Web3Forms/Formspree, free tier)?
9. **Domain & deployment:** Do you own a domain (e.g., quantoratech.com)? Confirm Vercel for hosting.
10. **Extras:** Do you want a downloadable CV, testimonials, blog/case-study pages, or analytics (privacy-friendly) in the initial release?

## 9. Acceptance Criteria (MVP)

- [ ] Workspace contains approved planning docs (`SRS`, `ARCHITECTURE`, `TECH_STACK`, `IMPLEMENTATION_PLAN`).
- [ ] Architecture reviewed and approved by founder before implementation.
- [ ] All 7 sections implemented with approved content.
- [ ] Responsive on mobile/tablet/desktop; no horizontal overflow.
- [ ] Dark charcoal + purple/blue premium theme applied consistently.
- [ ] DocuMind AI shown as featured project with honest status.
- [ ] Contact pathway tested end-to-end.
- [ ] Accessibility baseline checks pass (keyboard, contrast, labels, semantic headings).
- [ ] Lighthouse targets met (or deviations documented).
- [ ] Deployed to Vercel with working HTTPS URL.
- [ ] No secrets committed; no confidential employer info; no fabricated claims.
