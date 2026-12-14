# Tech Stack Recommendation
## Quantora Tech — Portfolio Website

| Field | Value |
|---|---|
| Document | Tech Stack v1.0 (Draft) |
| Date | 2026-12-11 |
| Status | Pending stakeholder review & approval |

---

## 1. Recommended Stack (Initial Release)

| Layer | Choice | Rationale |
|---|---|---|
| **Framework** | React 18 + TypeScript | Requested; strong ecosystem; component model fits section-based UI; type safety for maintainable content models. |
| **Build Tool** | Vite | Requested; fast dev/build, simple config, excellent TS/React support. |
| **Styling** | Tailwind CSS | Requested; rapid, consistent styling; easy dark-theme tokens; small production CSS when purged. |
| **Animation** | Framer Motion | Requested; declarative animations for hero/cards/reveals; supports `prefers-reduced-motion`. Use sparingly. |
| **Icons** | Lucide React | Requested; lightweight, consistent SVG icons. |
| **Routing** | React Router (only if needed) | Default MVP is a single-page section layout. Add router only for project detail routes (`/projects/:slug`) or future pages. |
| **Content** | Typed local data files (`.ts`) | No DB/CMS needed for MVP; content is versioned, reviewable, and type-checked. |
| **Forms** | Web3Forms / Formspree (free tier) *or* `mailto:` fallback | Avoids custom backend. Final choice depends on owner preference (see SRS Q8). |
| **Lint/Format** | ESLint + Prettier | Code quality and consistency. |
| **Testing (lightweight)** | Vitest + React Testing Library (optional MVP), Playwright (optional e2e) | Basic smoke/component tests for critical UI; keep minimal. |
| **Package Manager** | npm (default) / pnpm | Either is fine; lockfile committed. |
| **Hosting** | Vercel | Requested; free tier, GitHub integration, HTTPS, preview deploys, easy SPA/static hosting. |
| **Source Control** | GitHub | Requested. |

## 2. Frontend Architecture Recommendation

**Recommendation: Static React SPA (single-page, section-based) with typed content.**

- Render the portfolio as a fast, static-built React app.
- Use section components (`Home`, `About`, `Skills`, `Experience`, `Projects`, `Services`, `Contact`) composed in a main page.
- Store portfolio content in typed data modules (e.g., `src/data/projects.ts`) so updates do not require layout changes.
- Use component-level animation only where it adds clarity/polish (hero reveal, section fade-in, project card hover). Respect reduced-motion.
- Add React Router only if multi-page needs are confirmed (project case studies/blog). This avoids unnecessary complexity.

**Why this fits:** portfolio content is mostly static, SEO needs are modest, and the owner wants a lightweight, maintainable, free-tier deployment.

## 3. Backend Recommendation

**Recommendation: No dedicated backend for MVP.**

| Option | Use When | Verdict |
|---|---|---|
| **No backend (recommended)** | Static portfolio, contact via mailto or form SaaS | **Choose for MVP** |
| **Vercel Serverless Function (minimal)** | Need a thin contact endpoint/proxy without running a server | Acceptable Phase 1.5 if form service is unsuitable |
| **FastAPI (Python)** | Real APIs needed: auth, DB, admin, AI features, dynamic app logic | **Not needed now**; consider only for future product features |

**Rationale:** FastAPI is strong for Python APIs but adds deployment, CORS, security, and maintenance overhead with no MVP benefit. The site has no dynamic server-side requirement.

## 4. Database Recommendation

**Recommendation: No database for MVP.**

| Option | Use When | Verdict |
|---|---|---|
| **No DB / typed content files (recommended)** | Content changes infrequently, edited by developer/owner | **Choose for MVP** |
| **Headless CMS (e.g., Contentful/Sanity free tier)** | Owner wants non-code content editing | Future option |
| **PostgreSQL** | Dynamic data, admin, forms storage, auth, analytics, app features | **Not needed now** |

**Rationale:** PostgreSQL would be justified only if the site needs persistent dynamic data. For a portfolio, typed content in Git is simpler, free, auditable, and fast.

## 5. Key Dependencies (Proposed)

```json
{
  "dependencies": {
    "react": "^18.x",
    "react-dom": "^18.x",
    "framer-motion": "^11.x",
    "lucide-react": "^0.x"
  },
  "devDependencies": {
    "typescript": "^5.x",
    "vite": "^6.x",
    "@vitejs/plugin-react": "^4.x",
    "tailwindcss": "^3.x",
    "postcss": "^8.x",
    "autoprefixer": "^10.x",
    "eslint": "^9.x",
    "prettier": "^3.x"
  }
}
```

> Exact versions pinned at implementation time. Keep dependencies minimal.

## 6. Deployment & Environments

| Environment | Purpose | Platform |
|---|---|---|
| Local dev | Development | `vite` dev server |
| Preview | PR review | Vercel preview deployments |
| Production | Public site | Vercel production (GitHub main branch) |

**DNS/Domain:** Add custom domain when purchased (optional MVP).

## 7. Security / Config Notes

- Store any form public key as Vercel env var (e.g., `VITE_WEB3FORMS_KEY`) — only if key is intended to be public; otherwise use serverless proxy.
- Never commit `.env` secrets; provide `.env.example`.
- Enable standard security headers via Vercel config where appropriate.
- Use Dependabot/npm audit periodically.

## 8. Future-Proof Extensions (Only When Needed)

- **Project case study pages:** add React Router + MDX/content files.
- **Blog:** MDX or headless CMS.
- **Contact backend:** Vercel serverless function or FastAPI on a free-tier host.
- **Analytics:** Plausible/Umami (privacy-friendly) or Vercel Analytics.
- **DB:** PostgreSQL (managed free tier) only when a real dynamic feature requires it. 

**Decision rule:** add infrastructure only when a concrete, approved requirement cannot be met by the static architecture.