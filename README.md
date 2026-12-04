# Sève: Skincare Atelier

A premium multi-brand skincare storefront built with Next.js (App Router), TypeScript and Tailwind CSS, exported as a static site for GitHub Pages.

> All brands, products, prices, ratings and reviews are **demonstration data**.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Dev server on http://localhost:3000 |
| `npm run build` | Static export to `out/` (plus a prefetch-file fix-up, see below) |
| `npm start` | Serve `out/` locally |
| `npm run lint` | Type-check |
| `npm test` | Vitest unit tests (pricing, catalogue, checkout validation, cart store) |
| `npm run test:e2e` | Playwright end-to-end tests against `out/` (run `npx playwright install chromium` once first) |

## Deploying to GitHub Pages

1. Push to `main` on GitHub.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. `.github/workflows/deploy.yml` type-checks, tests, builds with the repo's base path (from `actions/configure-pages`) and deploys.

To build for a sub-path locally: `NEXT_PUBLIC_BASE_PATH=/repo-name npm run build`.

## Structure

```
src/
  app/            routes: home, shop, [audience], brands, concerns, product, search,
                  cart, wishlist, checkout, order-confirmation, journal, info pages,
                  sitemap.ts, robots.ts
  components/
    home/         hero, audience, brands, trending tabs, GSAP spotlight, collections…
    three/        React Three Fiber hero scene (dynamically imported, WebGL-gated)
    product/      ProductVisual (SVG packaging art), card, gallery, purchase panel
    shop/         Catalog: URL-synced filters, sort, load-more
    cart/ checkout/ layout/ ui/
  data/           brands, products, concerns, journal (demo datasets)
  lib/            catalog queries, pricing & coupons, checkout schema (Zod), formatting
  store/          Zustand stores: cart, wishlist, recently viewed, last order, UI
scripts/flatten-segments.mjs
```

## Notes

- **Product imagery.** `ProductVisual` draws each product's packaging (dropper, pump, jar, tube, bottle, bar) as SVG from the brand's colours. Swap it for `<img>`/`<picture>` once real photography (WebP/AVIF) is available.
- **3D.** The hero bottle and jar are procedural (lathe geometry plus a canvas-texture label), so no GLB download is needed. The scene loads only after hydration and only where WebGL exists, and it stays still under `prefers-reduced-motion`.
- **Persistence.** The cart, wishlist, recently viewed items and last order are kept in `localStorage`. Cart lines store only slug, variant and quantity; prices are always re-read from the catalogue.
- **Checkout** is a front-end demo: nothing is sent anywhere and card details are never stored. Demo coupons: `SEVE10`, `WELCOME500` (over ৳3,000), `FREESHIP`.
- **Prefetch fix-up.** Next 16's static export writes route-segment prefetch files into nested folders, but the client requests flat filenames. GitHub Pages can't rewrite URLs, so `scripts/flatten-segments.mjs` copies each file to the flat name after the build.
