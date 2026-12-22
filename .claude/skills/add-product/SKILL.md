---
name: add-product
description: Add, edit or remove a product or category in the Crafty World catalogue. Use for changes to names, prices, stock, images, variants or categories.
---

0. When `MONGODB_URI` is set and seeded, the site reads products from MongoDB, so file edits alone don't show.
   Run `npm run db:seed` for new products, or `npm run db:seed -- --overwrite` to reset existing ones
   (ask first: it replaces database edits).
1. Products are `product({...})` entries in `src/data/products.ts`, grouped by category.
2. Use a new unique `id` (number) and `slug`. Required: `name`, `category`, `productType`, `price`, `size`,
   `shortDescription`, `description`, `popularity`, `createdAt`.
3. `category` must be a slug in `src/data/categories.ts`, and `productType` one of its `subcategories` values.
4. A new category also needs a `categoryDefaults` entry in `products.ts` and `public/images/categories/<slug>.svg`.
5. Images: `public/images/products/<slug>-1.svg`, `-2.svg`, `-3.svg`. For real photos in another format,
   update `gallery()`. Read `scripts/generate-images.mjs` before running it, as it can overwrite images.
6. Run `npx tsc --noEmit`, open `/products/<slug>`, then use the `log-change` skill.
