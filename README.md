# VELLORETECH – Static React (Vite) + Supabase

Static React/Vite web application for VELLORETECH, with both the home consultation form (`#projectEnquiryForm`) and the dedicated enquiry page (`enquiry.html`) saving submissions directly to **Supabase (Free Plan)**—no Google Apps Script or custom backend server required.

## Project Structure

- `src/components/home/*` & `src/components/enquiry/*` – React page markup (`React.memo`).
- `src/styles/*` – Stylesheets (`styles.css`, `interactions.css`, `enquiry.css`).
- `src/lib/supabase.js` – Supabase client (`@supabase/supabase-js`) and `submitEnquiryToSupabase` bridge.
- `public/legacy/*` – Legacy UI scripts (`mascot.js`, `dropdowns.js`, `script.js`, `product-carousel.js`, `enquiry-form.js`, `home-form.js`, `enquiry-page.js`, `lucide.js`) loaded in order via `src/hooks/useLegacyScripts.js`.
- `supabase/schema.sql` – Postgres table & Row Level Security (RLS) policy for free-plan Supabase.
- Two HTML entries keep the original URLs: `index.html` and `enquiry.html`.

## Supabase Free Plan Setup

1. Create a free project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** in your Supabase dashboard and run [`supabase/schema.sql`](supabase/schema.sql).
   - Creates `public.enquiries` with validation constraints and RLS enabled.
   - Allows anonymous visitors (`anon`) to **INSERT** new enquiries only (`SELECT`/`UPDATE`/`DELETE` remain blocked).
3. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
4. Paste your **Project URL** and **Anon / Publishable Key** (from **Project Settings → API**) into `.env`:
   ```env
   VITE_SUPABASE_URL=https://your-project-ref.supabase.co
   VITE_SUPABASE_ANON_KEY=your-supabase-anon-or-publishable-key
   ```

## Run & Static Build

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # outputs pure static files to dist/
npm run preview  # preview the static dist/ build locally
```

Deploy the `dist/` folder directly to **Vercel** (configured via [`vercel.json`](vercel.json) with `cleanUrls: true` for `/` and `/enquiry`) or any static host (Cloudflare Pages, Netlify, GitHub Pages, Nginx):
1. Push/import this repository into Vercel (Framework Preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`).
2. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in **Vercel → Project Settings → Environment Variables**.
3. Deploy — all pages, legacy scripts, and product assets are served statically with zero backend server.

## Notes
- Three.js and GSAP load from CDN in the HTML heads.
