# Maison Douce

Demonstration website for a French patisserie. React, Vite, TypeScript, Tailwind CSS, React Three Fiber and GSAP.

```bash
npm install
npm run dev
```

`npm run build` writes the production site to `dist/`.

## Before going live

- `src/config/site.ts`: WhatsApp number (digits only, with country code), address, hours and Instagram URL.
- `src/data/products.ts`: products and prices, which are samples.
- On a domain of its own: set `base` to `/` in `vite.config.ts` and change the URLs in `index.html`.

## Pictures

Put a picture in `source-images/` named after its slot (for example `product-truffles.jpg`) and run `npm run images`.
It replaces the stand-in of the same name in `source-images/interim/`. `hero-*.png` files need a transparent background.

## Publishing

Every push to `main` builds the site and publishes it to GitHub Pages (`.github/workflows/pages.yml`).
In the repository, Settings > Pages > Source must be set to "GitHub Actions".
