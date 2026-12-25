@AGENTS.md

# Crafty World — project guide

Online store for handmade gifts (resin art, candles, sketches, bouquets, hampers). INR, India.

## Stack
Next.js 16.4.6 (App Router, Cache Components, Partial Prefetching, Turbopack) · React 19 · TypeScript ·
Tailwind CSS v4 · MongoDB via Mongoose · Nodemailer (contact form) · Lucide icons.

## Commands
| Task | Command |
| --- | --- |
| Dev server (port 3000) | `npm run dev` |
| Type check | `npx tsc --noEmit` |
| Lint | `npm run lint` |
| Production build | `npm run build` |
| Copy products to MongoDB | `npm run db:seed` (Node 22.6+) |

## Structure
```
CLAUDE.md, AGENTS.md, CHANGELOG.md
.claude/            launch.json, skills/
public/             logo.jpg, images/{categories,products,site}
scripts/            generate-images.mjs (placeholder SVGs), seed-products.mjs, order-report.mjs
src/
  app/              routes
    page.tsx        home
    products/       list, [slug] detail
    cart/  checkout/  thank-you/  contact-us/  about-us/  faq/
    shipping-policy/  return-policy/  privacy-policy/  terms-and-conditions/
    admin/          protected page, login/
    api/            admin/{setup,login,logout}, cart, checkout, contact, newsletter (route.ts each)
    layout.tsx, globals.css, sitemap.ts, robots.ts, opengraph-image.tsx, icon.jpg
  components/       common, layout, home, products, filters, cart, checkout, contact, admin
  config/site.ts    brand, contact details, socials, shipping rules, nav links
  context/          CartContext.tsx
  data/             products, categories, filters, faq, content
  hooks/            useProductFilters, useBodyScrollLock
  lib/              products (data access), filtering, cart, cart-store, cart-sync,
                    db, order-pricing, email, validation, api-client, orders, cart-invoice,
                    admin-auth, password, analytics
  models/           Cart, Product, Order, ContactMessage, Subscriber, Admin, AdminSession (Mongoose)
  types/            product, cart, filters
  utils/            cn, format
```

## How it fits together
- **Catalogue:** MongoDB (or `src/data/products.ts` when the database is unset or empty) -> `src/lib/products.ts`
  (cached, tag `products`) -> pages. Categories stay in code. Pages should not import `data/products` directly.
- **Cart:** `CartContext` -> `lib/cart-store.ts` (localStorage) -> `lib/cart-sync.ts` -> `/api/cart` -> MongoDB.
  Without `MONGODB_URI` the cart stays local only.
- **Checkout:** `/api/checkout` re-prices on the server (`lib/order-pricing.ts`) and saves the order. There is
  no online payment.
- **Contact:** `/api/contact` -> `lib/email.ts` (needs the `SMTP_*` and `CONTACT_INBOX_EMAIL` variables).
- **Newsletter:** saved to MongoDB; not sent to any provider.
- **Saved records:** orders start as `pending`; contact saves each message. `/admin` has a login
  (`lib/admin-auth.ts`, 8-hour sessions, locks after 5 wrong tries; the single admin is created once on `/admin/login`); the dashboard
  (`components/admin/Dashboard.tsx`, `lib/analytics.ts`) shows orders, customers, products and charts. Every admin page and
  admin API route must call `getAdmin()`.

## Rules
- Environment variables are listed in `.env.example`. Never print or commit `.env.local`.
- Colours: the default Tailwind palette is removed. Use only the tokens in `src/app/globals.css`.
- Never trust prices or input from the browser; validate on the server.
- `README.md` is partly out of date (old name and colours). Trust the code.

## Tracking changes
After any change to the project, add an entry to `CHANGELOG.md` (skill: `log-change`).
Keep the structure section above current when folders are added, moved or removed.
