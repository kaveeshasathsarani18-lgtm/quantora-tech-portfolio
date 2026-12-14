# System Architecture
## Quantora Tech — Portfolio Website

| Field | Value |
|---|---|
| Document | Architecture v1.0 (Draft) |
| Date | 2026-12-11 |
| Status | Pending stakeholder review & approval |

---

## 1. Architecture Goals

- **Lightweight:** no unnecessary backend/database.
- **Maintainable:** content updates via typed data files; clear component boundaries.
- **Scalable:** can grow to project case studies/blog/backend later without rewrite.
- **Performant:** static build, optimized assets, minimal JS.
- **Accessible:** semantic structure, keyboard support, reduced-motion support.
- **Secure:** no secrets in repo, HTTPS deployment, minimal attack surface.

## 2. High-Level Architecture

```text
┌─────────────────────────────────────────────────────────────┐
│                        User Browser                         │
│  (Desktop / Tablet / Mobile)                                │
└──────────────────────────┬──────────────────────────────────┘
                           │ HTTPS
┌──────────────────────────▼──────────────────────────────────┐
│                     Vercel (Static Hosting)                  │
│  - Serves built React SPA (HTML/CSS/JS/assets)              │
│  - CDN, HTTPS, preview deployments                           │
└──────────────────────────┬──────────────────────────────────┘
                           │ (optional, MVP only if form enabled)
          ┌────────────────┴────────────────┐
          │                                 │
┌─────────▼──────────┐           ┌──────────▼─────────────┐
│  Form Service       │           │  External Links         │
│  (Web3Forms/        │           │  GitHub, LinkedIn,      │
│   Formspree)        │           │  Email, Project demos   │
└─────────────────────┘           └────────────────────────┘
```

**MVP runtime has no custom backend and no database.** The frontend is a static Vite/React build deployed to Vercel.

## 3. Frontend Architecture

### 3.1 Pattern
- **Single-Page Application (SPA)** with section-based navigation.
- Component-driven UI with typed content models.
- Data-driven sections: projects/skills/services/experience rendered from typed config.

### 3.2 Layers

```text
src/
  components/     -> Reusable UI (Button, Card, SectionHeading, Badge, etc.)
  sections/       -> Page sections (Hero, About, Skills, Experience, Projects, Services, Contact)
  layout/         -> Header, Footer, PageLayout, SkipLink
  data/           -> Typed content (siteConfig, projects, skills, experience, services)
  types/          -> TypeScript interfaces/types
  hooks/          -> Small reusable hooks (active section, reduced motion, scroll)
  lib/            -> Utilities (cn/classnames, constants)
  assets/         -> Local images/icons (if any)
  styles/         -> Global styles/tokens (Tailwind entry)
```

### 3.3 Data Flow

```text
Typed Data (src/data/*.ts)
        │
        ▼
Section Components (map/render)
        │
        ▼
UI Components (presentational)
        │
        ▼
Rendered Page
```

- No global state manager needed for MVP.
- Local component state only for UI interactions (mobile nav, filter, form state).
- Content updates are made by editing typed data files.

### 3.4 Routing Strategy
- **MVP:** No router required; single page with anchor links (`#about`, `#projects`, etc.).
- **Phase 2 (if approved):** Add React Router for `/projects/:slug` case-study pages and/or `/blog`.

## 4. Backend Architecture

### 4.1 MVP (Recommended)
**None.** No FastAPI/server required.

### 4.2 Contact Handling Options

| Option | Pros | Cons | Recommendation |
|---|---|---|---|
| `mailto:` link | Zero infra, free, private | Depends on user's mail client | Include as baseline fallback |
| Web3Forms/Formspree | Real form UX, free tier, no backend | Third-party dependency, public key/config | Recommended if form desired |
| Vercel Serverless Function | Controlled endpoint, hides provider key | Small code surface to maintain | Use if key must be hidden |

### 4.3 Future Backend (Only if needed)
If a real backend is required later (not MVP):
- **FastAPI** (Python) for API endpoints.
- Deploy as a separate service (e.g., Render/Fly/Railway free tier) or Vercel Python function where appropriate.
- Keep frontend and backend decoupled via REST API.

## 5. Database Strategy

### 5.1 MVP (Recommended)
**No database.** Content stored as typed TypeScript data files in the repository.

**Why:**
- Portfolio content is small and changes infrequently.
- No user-generated persistent data.
- Zero cost, zero ops, fastest performance.
- Git provides version history and review.

### 5.2 Future Database (Only if needed)
If dynamic features are approved:
- **PostgreSQL** (managed free tier, e.g., Supabase/Neon) for structured data.
- Use cases that would justify DB: blog/CMS, admin-managed projects, contact message storage, analytics dashboard.
- Access via a backend API (FastAPI) — never direct DB access from browser.

## 6. Proposed Folder Structure

```text
Quantora Tech/
├── docs/
│   ├── SRS.md
│   ├── ARCHITECTURE.md
│   ├── TECH_STACK.md
│   └── IMPLEMENTATION_PLAN.md
├── public/
│   ├── favicon.svg
│   ├── og-image.png              # social preview (approved asset)
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── assets/
│   │   └── images/               # local images (optimized)
│   ├── components/
│   │   ├── ui/                   # Button, Card, Badge, Container, SectionHeading, etc.
│   │   └── shared/               # SocialLinks, TechTag, ExternalLink
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Experience.tsx
│   │   ├── Projects.tsx
│   │   ├── Services.tsx
│   │   └── Contact.tsx
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── PageLayout.tsx
│   ├── data/
│   │   ├── site.ts               # brand, nav, social links, meta
│   │   ├── projects.ts
│   │   ├── skills.ts
│   │   ├── experience.ts
│   │   └── services.ts
│   ├── types/
│   │   └── index.ts              # Project, Experience, Service, Skill types
│   ├── hooks/
│   │   ├── useActiveSection.ts
│   │   └── useReducedMotion.ts
│   ├── lib/
│   │   └── utils.ts
│   ├── styles/
│   │   └── index.css             # Tailwind directives + base tokens
│   ├── App.tsx
│   └── main.tsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.ts
├── postcss.config.js
├── eslint.config.js
└── README.md
```

**Notes:**
- `data/` is the single source of truth for portfolio content.
- `sections/` map 1:1 to required website sections.
- Structure supports adding `pages/` + router later without moving existing sections.

## 7. Design System Direction (Architecture-Level)

- **Theme:** dark charcoal base (`#0F1115`–`#181B22` range), purple/blue accents (to be finalized as tokens).
- **Typography:** modern sans-serif (e.g., Inter/Plus Jakarta Sans) + optional mono accent; loaded efficiently.
- **Layout:** max-width container, generous spacing, clear visual hierarchy.
- **Motion:** subtle entrance/reveal and hover transitions; disabled/reduced when `prefers-reduced-motion` is set.
- **Components:** cards, badges, buttons, section headings, timeline/cards for experience.

## 8. Quality & Cross-Cutting Concerns

- **Accessibility:** semantic landmarks, heading order, labels, focus styles, contrast checks, skip link.
- **SEO:** meta tags, OG tags, canonical, sitemap/robots, semantic content.
- **Performance:** optimized images, font loading strategy, minimal dependencies, lazy loading where useful.
- **Security:** no secrets committed, HTTPS, safe external links (`rel="noopener noreferrer"`).
- **Observability (optional):** privacy-friendly analytics only if approved.

## 9. Architecture Decision Summary

| Decision | Choice | Status |
|---|---|---|
| Frontend | React + TypeScript + Vite + Tailwind + Framer Motion | Recommended |
| Backend | None for MVP | Recommended |
| Database | None for MVP (typed content files) | Recommended |
| Hosting | Vercel + GitHub | Recommended |
| Contact | mailto baseline + form service optional | Pending owner input |
| Routing | No router in MVP; add when needed | Recommended |

**No implementation will begin until this architecture is reviewed and approved.**