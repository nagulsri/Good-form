# Good Form customer site

A browse-first men's grooming and essentials storefront built with React, Vite, Tailwind CSS, Framer Motion and Supabase. It has no cart, checkout, or customer accounts.

## Run locally

Requirements: Node.js 20.19+ or 22.12+.

```bash
cd customer-site
npm install
cp .env.example .env
```

Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env`, then run:

```bash
npm run dev
```

Add your hero video at `public/hero.mp4`. Until one is supplied, the hero image poster is shown.

## Supabase setup

1. In the Supabase dashboard, open **SQL Editor**, paste in [`supabase/schema.sql`](./supabase/schema.sql), and run it.
2. In **Project Settings → API**, copy the project URL and publishable (or legacy anon) key into `.env`.
3. In **Storage**, confirm the public `product-images` bucket exists. The schema enables public reads, not public uploads.
4. Add products, occasions and occasion-product links through the admin portal. Set `occasion_products.sort_order` to control the top-to-bottom order for each occasion.
5. To display an image, put its public Storage URL in `products.image_url`.

The SQL grants public `SELECT` only. Configure write policies for the separately authenticated admin portal; never expose a service-role key in this frontend.

`products.category` should match one of the storefront filters: Skincare, Beard care, Hair care, Fragrance, Shaving, Accessories, Clothing, Everyday essentials or Other.

## Contact links and brand

Update the WhatsApp and Instagram URLs in [`src/config.js`](./src/config.js). Change `BRAND_NAME` in that file to rename the storefront.

## Build and deploy

```bash
npm run build
npm run preview
```

### GitHub Pages

This repository is a Vite app, so GitHub Pages must deploy the built `dist` folder rather than the source branch. The workflow at [`.github/workflows/deploy-pages.yml`](./.github/workflows/deploy-pages.yml) builds the app with the `/Good-form/` project-site base path and deploys it through GitHub Actions.

1. In GitHub **Settings → Pages**, set **Source** to **GitHub Actions**.
2. In **Settings → Secrets and variables → Actions → Variables**, add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` for the same Supabase project used by the admin site.
3. Push the workflow and site changes to the repository's `main` branch, then wait for the **Deploy customer site to GitHub Pages** action to finish.
4. Open `https://nagulsri.github.io/Good-form/`. The workflow also publishes an SPA fallback so direct links such as `/Good-form/products` work.

Deploy to **Vercel** or **Netlify** by importing this folder as the project root, using `npm run build` and `dist` as the output directory. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in the hosting provider's environment settings. Both providers support Vite's SPA route fallback; if needed, add a rewrite from `/*` to `/index.html`.

For Vercel, a minimal `vercel.json` rewrite is:

```json
{ "rewrites": [{ "source": "/(.*)", "destination": "/" }] }
```

For Netlify, create `public/_redirects` containing:

```text
/* /index.html 200
```
