# FERT CREATIVES

Single-page, Amharic-default (`lang="am"`) editorial agency website for **FERT CREATIVES** with an instant Amharic (`አማ`) / English (`EN`) switcher, mobile-first horizontal swipe rails, lazy `9:16` tap-to-play video modal, Cloudflare R2 media wiring, and Supabase Edge Function inquiry submission.

## Quick Setup

```bash
npm install
cp .env.example .env
npm run dev
```

## 1. Benaiah & Menbere Typography

- **Benaiah (Display Hooks & Titles):** `public/fonts/Benaiah.otf` and `public/fonts/Benaiah.ttf` are pre-installed and loaded via `@font-face` in `src/styles/tokens.css` (preloaded in `index.html`).
- **Menbere, Playfair Display & DM Sans:** Loaded from Google Fonts in `index.html` with `display=swap`.

## 2. Cloudflare R2 Vertical Videos & Posters

Off-screen `<video>` elements never preload on initial page load. Cards render lightweight posters (or brand slates) and mount `<video>` inside `src/components/VideoModal.tsx` only when clicked.

1. Upload vertical MP4s and poster thumbnails to a public Cloudflare R2 bucket matching the paths in `src/data/fertData.ts`:
   - Works: `works/commercial-01.mp4`, `posters/commercial-01.jpg`, etc.
   - Viral Posts: `viral/viral-01.mp4`, `posters/viral-01.jpg`, etc.
2. Set your public R2 bucket base URL in `.env`:
   ```env
   VITE_R2_PUBLIC_URL=https://pub-xxxxxxxxxxxxxxxx.r2.dev
   ```
3. You can also set full direct URLs per item via `videoUrlOverride` and `posterUrlOverride` in `WORKS_DATA` or `VIRAL_POSTS_DATA` inside `src/data/fertData.ts`.

## 3. Live Contact Phone Number

Update `VITE_CONTACT_PHONE` in `.env` (or `AGENCY_CONFIG` inside `src/data/fertData.ts`):

```env
VITE_CONTACT_PHONE=+251-911-000-000
```

## 4. Supabase Edge Function / Webhook Inquiry Form

1. Set your endpoint in `.env`:
   ```env
   VITE_SUPABASE_FUNCTION_URL=https://<project-ref>.supabase.co/functions/v1/submit-inquiry
   VITE_SUPABASE_ANON_KEY=<optional-anon-key>
   ```
2. `src/components/ContactFooter.tsx` sends a `POST` request (`Content-Type: application/json`):
   ```json
   {
     "name": "...",
     "brand": "...",
     "contact": "...",
     "packageId": "ruby",
     "packageName": "...",
     "brief": "...",
     "language": "am",
     "submittedAt": "2026-12-30T14:30:00.000Z"
   }
   ```
3. Ensure your Edge Function returns CORS headers (`Access-Control-Allow-Origin`, `Access-Control-Allow-Headers: content-type, authorization`).

## 5. Manifest Data Customization

All bilingual copy, works (`WORKS_DATA`), viral links (`VIRAL_POSTS_DATA`), managed social channels (`ACCOUNTS_GROWTH_DATA`), client testimonials (`TESTIMONIALS_DATA`), and monthly packages (`PACKAGES_DATA` — Opal, Ruby, Diamond) live in `src/data/fertData.ts`.
