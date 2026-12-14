# Quantora Tech

Personal portfolio website for **Kaveesha Sathsarani** (Quantora Tech).

**Tagline:** Engineering Intelligence. Building Possibilities.

## Stack
- React + TypeScript + Vite
- Tailwind CSS
- Framer Motion
- Lucide React

## Local development
```bash
npm install
npm run dev
```

## Quality checks
```bash
npm run lint
npm run build
npm run preview
```

## Content
Portfolio content is managed in typed data files under `src/data/`:
- `site.ts` — brand/profile/contact
- `skills.ts` — skill groups
- `experience.ts` — experience & education
- `projects.ts` — featured projects
- `services.ts` — services

## Notes
- MVP is static (no backend/database).
- Contact form uses `mailto:` by default. A free form service (e.g., Web3Forms) can be added later.
- Update `public/sitemap.xml` and meta URLs with the final domain after deployment.
