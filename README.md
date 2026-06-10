# PageTailor Text Generator

AI-powered SaaS scaffold for generating brand-related website page copy from manual brand inputs or scraped public pages.

## Stack
- SvelteKit + Vercel
- Supabase Auth, Postgres, RLS
- Stripe Checkout subscriptions
- ScraperAPI page scraping

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy env file:
   ```bash
   cp .env.example .env
   ```
3. Create a Supabase project and run `supabase/schema.sql` in the SQL editor.
4. Add Supabase, Stripe, and ScraperAPI keys to `.env`.
5. Create Stripe recurring prices and set `STRIPE_PRICE_STARTER` and `STRIPE_PRICE_PRO`.
6. Run locally:
   ```bash
   npm run dev
   ```

## Important routes
- `/` landing page
- `/login` magic-link auth
- `/dashboard` generate/scrape/save page copy
- `/pricing` Stripe Checkout entry
- `/api/generate` JSON generation endpoint
- `/api/scrape` JSON scrape endpoint
- `/api/webhooks/stripe` Stripe webhook

## Replace mock AI generation
The file `src/lib/server/generator.ts` uses deterministic copy generation so the app runs without an AI key. Replace `generatePageCopy()` with your preferred LLM call.

## Deploy on Vercel
Connect the GitHub repo to Vercel, add all environment variables, and deploy. Add the production webhook URL in Stripe:

`https://your-domain.com/api/webhooks/stripe`
