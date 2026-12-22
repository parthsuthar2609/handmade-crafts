---
name: add-page
description: Add a new page or API route to this Next.js 16 site. Use when creating anything under src/app.
---

1. Read the matching guide in `node_modules/next/dist/docs/` first (see `AGENTS.md`). Cache Components is on,
   so request-time data needs a `<Suspense>` boundary.
2. Page: `src/app/<route>/page.tsx` with a `metadata` export (title, description, canonical).
   Reuse `PageHeader` and `Container`; policy pages use `LegalPage`.
3. API: `src/app/api/<name>/route.ts`. Validate input on the server (`src/lib/validation.ts`).
4. Add the route to `staticRoutes` in `src/app/sitemap.ts`, and to `mainNav` or `supportLinks` in
   `src/config/site.ts` if it should appear in menus.
5. Use the check-project skill, then the log-change skill.
