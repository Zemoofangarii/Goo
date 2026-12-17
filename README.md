# Goo — furnished apartment rentals (daily · weekly · monthly)

Next.js 16 · Supabase · Three.js (R3F) · GSAP · next-intl (EN/AR, LTR/RTL — language is a cookie, never in the URL) · next-themes (light/dark) · Tailwind v4

## Run

```bash
npm install
npm run dev        # http://localhost:3000
```

Without Supabase keys the site runs on built-in demo data (`lib/seed.ts`) and `/admin` shows a setup notice.

## Connect Supabase

1. Create a project at supabase.com.
2. SQL Editor → paste and run `supabase/migrations/0001_init.sql` (tables, RLS, storage bucket `unit-images`).
3. `cp .env.example .env.local` and fill `NEXT_PUBLIC_SUPABASE_URL` + `NEXT_PUBLIC_SUPABASE_ANON_KEY` (Project Settings → API).
4. Authentication → Users → **Add user** (email + password) for yourself.
5. Make that user an admin (SQL Editor):
   ```sql
   update public.profiles set role = 'admin'
   where id = (select id from auth.users where email = 'you@example.com');
   ```
6. Sign in at `/login` → `/admin`.

## What the admin can manage

| Section | Controls |
|---|---|
| Apartments | bilingual title/description/location, daily/weekly/monthly prices, specs, amenities, image upload, featured + published flags |
| Bookings | review requests, confirm / cancel (confirmed dates block new requests) |
| Messages | contact-form inbox, mark read, delete |
| Testimonials / FAQs | bilingual content shown on the home page |

Admin writes are checked twice: in the server action (`requireAdmin`) and by Supabase RLS (`is_admin()`).

## Where things live

- `lib/config.ts` — brand name, contact details, amenities list (rebrand here)
- `messages/en.json`, `messages/ar.json` — all UI copy
- `app/globals.css` — design tokens (light/dark palette, buttons, fields)
- `components/Hero3D.tsx` — Three.js city scene · `components/Animations.tsx` — GSAP scroll effects
- `lib/pricing.ts` — stays of 7+ nights use the weekly rate/night, 28+ use the monthly rate/night
- `i18n/request.ts` — picks the language: `NEXT_LOCALE` cookie → browser language → English. The header toggle sets the cookie (`setLocale` in `lib/actions.ts`)
- `proxy.ts` — Supabase session refresh
