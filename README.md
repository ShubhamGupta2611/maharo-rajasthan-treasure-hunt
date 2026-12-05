# Maharo Rajasthan Treasure Hunt — Rajasthan Club, VIT Chennai

Mobile-first, zero-navigation static clue system for 10 treasure hunt locations (`/clue/1` through `/clue/10`).

## Folder Structure

- `index.html` — Root HTML shell loading typography and React entry point.
- `src/data/clues.js` — Single editable file containing all 10 clue texts.
- `src/components/ClueCard.jsx` — Shared clue card component and invalid-route notice.
- `src/components/RajasthaniChristmasMotifs.jsx` — Inline SVG Rajasthani jharokha & Christmas holly/star accents.
- `src/styles/clue.css` — Mobile-first theme styles (Royal Maroon, Antique Gold, Cream, Dark Green).
- `src/App.jsx` — Direct `/clue/1`–`/clue/10` path parser with no homepage or navigation.
- `qr.config.js` — Configurable `BASE_URL` for generating printable QR codes.
- `scripts/generate-qr.mjs` — Generates 10 high-resolution PNG QR codes in `qr-codes/`.
- `scripts/prepare-static-routes.mjs` — Post-build script creating `dist/clue/1/index.html`–`dist/clue/10/index.html` for direct static access.
- `netlify.toml` & `public/_redirects` — Static hosting rewrite rules.

## Commands

- `npm run dev` — Start local development server.
- `npm run build` — Build production bundle and static `/clue/1`–`/clue/10` routes in `dist/`.
- `npm run preview` — Preview the production `dist/` build locally.
- `npm run generate-qr` — Generate 10 QR codes in `qr-codes/` using `BASE_URL` from `qr.config.js`.
- `BASE_URL=https://your-domain.pages.dev npm run generate-qr` — Generate QR codes for your live deployment URL.
