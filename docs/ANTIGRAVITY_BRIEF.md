# Antigravity Development Brief
## Quantora Tech — Personal Portfolio Website

| Field | Value |
|---|---|
| Document | Antigravity Development Brief v1.0 |
| Date | 2026-12-11 |
| Owner | Kaveesha Sathsarani (Quantora Tech) |
| Status | Ready for use after architecture approval |

> **How to use this brief:** Give this document to Antigravity (or any coding agent) as the implementation instruction set. The agent must follow the constraints and must not begin coding until the owner approves the architecture.

---

## 1. Mission

Build a premium, modern, professional personal portfolio website for **Quantora Tech** (Kaveesha Sathsarani) that showcases data engineering, AI automation, and software development capabilities and attracts international freelance clients and recruiters.

## 2. Brand & Owner Profile (Verified — Do Not Alter)

- **Brand name:** Quantora Tech
- **Tagline:** Engineering Intelligence. Building Possibilities.
- **Public name:** Kaveesha Sathsarani
- **Professional title:** Data Engineer | AI Automation Developer
- **Education:** Data Science undergraduate
- **Current/Recent role:** Data Engineer at Sherpa Spatial (approx. 1 year), spatial/geospatial data work
- **Broader knowledge areas:** SQL, data mining, data warehousing, data pipelines, data analysis, software development
- **Email:** kaveeshasathsarani18@gmail.com
- **LinkedIn:** https://www.linkedin.com/in/kaveesha-sathsarani-witharana-1720742bb
- **GitHub:** https://github.com/kaveeshasathsarani18-lgtm
- **Photo:** use professional photo later (leave clean placeholder/avatar slot)

## 3. Hard Constraints (Non-Negotiable)

1. **No fabrication.** Do not invent achievements, metrics, clients, testimonials, certifications, or project results.
2. **No exaggeration.** Keep experience as "around 1 year" / "1+ year". Do not claim senior/advanced expertise without evidence.
3. **No confidential employer data.** Sherpa Spatial description must remain high-level and non-confidential.
4. **No unnecessary infrastructure.** MVP is static frontend only. No FastAPI, no PostgreSQL, no custom backend unless explicitly approved later.
5. **No implementation before approval.** Architecture/docs must be reviewed and approved by owner before coding starts.
6. **No secret leaks.** Never commit `.env` secrets or API keys.
7. **No generic template look.** Design must feel premium, intentional, and brand-specific.
8. **Accessibility and performance are required.** Not optional polish.

## 4. Approved Technical Direction (Proposed)

- **Frontend:** React + TypeScript + Vite
- **Styling:** Tailwind CSS
- **Animation:** Framer Motion (subtle only)
- **Icons:** Lucide React
- **Content:** typed local data files (`src/data/*.ts`)
- **Hosting:** Vercel (GitHub integration)
- **Backend:** none for MVP
- **Database:** none for MVP
- **Contact:** mailto baseline; optional free-tier form service (Web3Forms/Formspree) only if owner confirms

## 5. Site Structure (Required Sections)

1. **Home / Hero** — brand, tagline, name, title, primary CTAs
2. **About Me** — factual bio, focus areas
3. **Technical Skills** — categorized skills/technologies
4. **Professional Experience** — Sherpa Spatial (approved, non-confidential)
5. **Featured Projects** — project cards; DocuMind AI first (In Development)
6. **Services** — clear service offerings + contact CTA
7. **Contact** — email/socials + optional form

## 6. Design Brief

### Visual Direction
- **Theme:** premium dark tech aesthetic
- **Background:** dark charcoal (not pure black)
- **Accents:** purple and blue (used sparingly for highlights, CTAs, borders, glows)
- **Typography:** modern sans-serif (e.g., Inter / Plus Jakarta Sans), strong hierarchy
- **Layout:** spacious, clean grid, strong section rhythm, clear CTA paths
- **Components:** refined cards, subtle borders/glass surfaces, badges, timeline/experience cards
- **Motion:** subtle fade/slide reveals, gentle hover states; respect `prefers-reduced-motion`
- **Imagery:** optional abstract tech/geometric accent; no cluttered stock photos

### UX Principles
- Immediate clarity: who Kaveesha is and what Quantora Tech does within 5 seconds.
- Scannable sections with strong headings and short copy.
- Project cards interactive but not distracting.
- Contact path always obvious.
- Mobile-first responsive behavior.

### Avoid
- Generic template hero with meaningless gradients everywhere
- Excessive animation/parallax
- Neon overload / low-contrast text
- Fake stats counters
- Overcrowded skill charts with fake percentages

## 7. Content Source

Use `docs/PORTFOLIO_CONTENT.md` as the content draft.

Rules when implementing content:
- Copy only approved/factual content.
- Keep `[TBD]/[CONFIRM]` items as placeholders in code data/comments until owner confirms; do not publish invented replacements.
- Normalize LinkedIn URL to full `https://` form.
- Use mailto link for email.

## 8. Component / Data Architecture

### Required Structure
```text
src/
  components/ui/      # Button, Card, Badge, Container, SectionHeading, Input, Textarea
  components/shared/  # SocialLinks, TechTag, ProjectCard, ServiceCard
  sections/           # Hero, About, Skills, Experience, Projects, Services, Contact
  layout/             # Header, Footer, PageLayout
  data/               # site.ts, projects.ts, skills.ts, experience.ts, services.ts
  types/              # index.ts
  hooks/              # useActiveSection.ts, useReducedMotion.ts
  lib/                # utils.ts
```

### Data Model Guidance (TypeScript)
Define typed interfaces for:
- `SiteConfig` (brand, name, title, tagline, email, socials, nav)
- `SkillGroup` (category, items)
- `ExperienceItem` (role, company, period, location?, summary, bullets[])
- `Project` (name, tagline, description, status, tech[], image?, links{})
- `Service` (title, description, icon/key)

Render sections by mapping over data files.

## 9. Section-by-Section Implementation Instructions

### Header
- Sticky/top nav with brand wordmark `Quantora Tech`.
- Links scroll to sections; active section highlight.
- Mobile hamburger menu with accessible toggle.

### Hero
- Content from SiteConfig.
- Two CTAs: `View Projects` (scroll to projects), `Get in Touch` (scroll to contact).
- Subtle background accent (gradient mesh/grid/glow) — performant CSS/SVG.

### About
- Short factual bio + focus-area cards.
- Photo slot placeholder (circle/rounded frame) with note-ready swap.

### Skills
- Grouped cards/tags by category.
- No percentages.

### Experience
- Timeline or stacked cards.
- Sherpa Spatial entry with approved bullets only.
- Show "Approx. 1 year" clearly.

### Projects
- Responsive grid of interactive cards.
- `DocuMind AI` card: title, description, `In Development` badge, tech tags (only confirmed), links hidden if unavailable.
- Card hover: subtle lift/border glow.

### Services
- 3–5 service cards with icon, title, short description.
- CTA button to contact.

### Contact
- Contact cards/links for email, LinkedIn, GitHub.
- Optional form:
  - if using Web3Forms: POST to Web3Forms endpoint with access key from env (`VITE_WEB3FORMS_KEY`); show success/error states.
  - if not confirmed: implement mailto CTA + direct links only.

### Footer
- Brand, tagline, copyright, social icons.

## 10. Accessibility, SEO, Performance Checklist

### Accessibility
- [ ] Semantic landmarks (`header`, `main`, `section`, `footer`, `nav`)
- [ ] One `h1`; logical heading order
- [ ] Skip-to-content link
- [ ] Keyboard-accessible nav/menu/buttons/links
- [ ] Visible focus styles
- [ ] Color contrast meets WCAG AA
- [ ] Alt text for meaningful images; decorative images hidden
- [ ] Form labels/errors (if form used)
- [ ] `prefers-reduced-motion` respected

### SEO
- [ ] Title + meta description
- [ ] Open Graph + Twitter meta
- [ ] Canonical URL placeholder
- [ ] `robots.txt` + `sitemap.xml`
- [ ] Favicon

### Performance
- [ ] Optimize images (size/format)
- [ ] Avoid heavy libraries
- [ ] Lazy-load non-critical images
- [ ] Keep animations GPU-friendly (`transform`/`opacity`)
- [ ] Lighthouse targets: Perf ≥ 90, A11y ≥ 95, BP ≥ 95, SEO ≥ 90

## 11. Quality Gates (Run Before Handover)

```bash
npm run lint
npm run typecheck   # or tsc --noEmit
npm run build
npm run preview
```

Manual checks:
- Mobile (360px), tablet (768px), desktop (1280px+)
- Keyboard-only navigation
- Contact flow (mailto or form submit)
- No console errors
- No broken links

## 12. Suggested Implementation Prompts for Antigravity

Use these in order (one phase at a time):

1. **Setup:** "Read docs/SRS.md, docs/ARCHITECTURE.md, docs/TECH_STACK.md, docs/PORTFOLIO_CONTENT.md. Initialize a Vite React TS project with Tailwind, Framer Motion, Lucide. Create the folder structure from docs/ARCHITECTURE.md. Do not add backend/DB."
2. **Foundation:** "Implement design tokens and base layout (Header/Footer/Container/SectionHeading) using dark charcoal + purple/blue theme. Mobile responsive."
3. **Sections:** "Implement Hero, About, Skills, Experience, Projects, Services, Contact using typed data files. Use only content from docs/PORTFOLIO_CONTENT.md. Keep TBD items as placeholders."
4. **Polish:** "Add subtle Framer Motion reveals, active nav state, reduced-motion support, SEO meta, sitemap/robots. Run lint/typecheck/build and fix issues."
5. **Deploy:** "Prepare Vercel deployment config and README. Verify production build."

## 13. Owner Decisions Needed Before Coding

- [ ] Approve architecture (static frontend, no FastAPI/PostgreSQL)
- [ ] Confirm bio tone (Option A personal-led recommended)
- [ ] Confirm Sherpa Spatial dates + 2–3 approved responsibility bullets
- [ ] Confirm DocuMind AI public details (features/tech/links)
- [ ] Confirm services list
- [ ] Confirm contact form: mailto-only or Web3Forms/Formspree
- [ ] Confirm location/remote availability text
- [ ] Confirm education institution (optional)

---

**Instruction to Antigravity:** Be precise, factual, and conservative. Build a premium portfolio, not a flashy demo. When information is missing, leave a clearly marked TODO placeholder and ask the owner — never guess.