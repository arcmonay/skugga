# Skugga

Nordic architectural shading house. Window coverings, privacy, light control, and commercial treatments.

Live catalog runs on `data/catalog.json` and a browser cart until Shopify credentials are set.

## Shopify

1. Copy `.env.example` to `.env.local` and set `SHOPIFY_STORE_DOMAIN` and `SHOPIFY_STOREFRONT_TOKEN`.
2. `npm run catalog` regenerates the JSON catalog.
3. `npm run catalog:csv` writes `data/shopify-products.csv` for Shopify Admin → Products → Import.
4. Image Src in the CSV points at `https://raw.githubusercontent.com/arcmonay/skugga/main/public` plus each product image path.

Until those env vars exist, the site does not call the Storefront API.

## Scripts

- `npm run dev` — local App Router
- `npm run build` — production build
- `npm run catalog`
- `npm run catalog:csv`

© 2025 Skugga.
