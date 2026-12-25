# Changelog

Newest first. One entry per change: what changed, which files, and whether it was checked.

## 2026-12-25
- After ordering, customers are redirected to a new `/thank-you` page (`src/app/thank-you/page.tsx`).
- Removed all payment functionality: checkout now places the order directly and empties the cart; payment
  form, payment code, env variables and payment wording removed.
- Built the admin dashboard (order search, customer and product tables, charts) and order indexes;
  fixed the `/admin` current-time prerender error.
- Admin is now created once through a setup form on `/admin/login` (`/api/admin/setup`); removed the
  `admin:create` command. Not checked: creating the account (left for the owner).
- Added an "Admin login" button to the footer (`src/components/layout/Footer.tsx`).
- Added admin login: `/admin`, `/admin/login`, login/logout APIs, hashed password and sessions in MongoDB,
  and `npm run admin:create`. Checked: type check, lint, build without the database, empty sign-in rejected.
  Not checked: a real sign-in (Atlas was not reachable).

## 2026-12-22
- Added a "Download invoice" button on the cart page (PDF proforma, `src/lib/cart-invoice.ts`, no new package).
- Added `getOrders()` in `src/lib/orders.ts` (server only). Checked: type check and lint; not yet called by any page.
- Added `scripts/order-report.mjs`, a read-only order and subscriber report. Checked: run against Atlas.
- Connected MongoDB Atlas through ignored env files and seeded 56 products. Checked: cart, order, message and subscriber records save.
- Added the database backend: models for products, orders, messages and subscribers; products read from MongoDB
  with a fallback to the built-in list; `npm run db:seed`; checkout now requires valid product options.
  Checked: type check, lint, build and local requests without a database. Not checked against a real MongoDB.
- Fixed the README line that was saved in the wrong text encoding; set the GitHub remote. Checked: README diffs as text.
- Set up Git with a first commit of the whole project. Checked: `.env.local` is not tracked.
- Added `.claude/launch.json` to start the dev server. Checked: home page loads.
- Added `CLAUDE.md` (project map), this changelog and project skills in `.claude/skills/`.
