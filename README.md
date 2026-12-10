# Vididhi Vihar — guest house and function hall website

A fast, animated, mobile-first website for **Vididhi Vihar**, a daily-rent guest
house and function hall in Vizianagaram, Andhra Pradesh. It has a public site
and a password-protected owner panel.

- **Stack:** React 19, Vite, Tailwind CSS 4, Framer Motion (`motion`), Supabase.
- **Palette:** ivory, deep maroon, gold. Playfair Display headings, Poppins body.

## Run it

```sh
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run typecheck
```

## What is inside

| Path | What it does |
| --- | --- |
| `src/pages/Home.tsx` | Public page: all sections in order |
| `src/pages/Admin.tsx` | Owner panel at `/admin` |
| `src/sections/*` | One file per page section |
| `src/components/*` | Loader, nav, buttons, lightbox, counters, floating buttons |
| `src/content.ts` | All default text, prices, facilities and photos |
| `src/lib/store.ts` | Data layer: Supabase, with a localStorage fallback |
| `src/lib/dates.ts` | Date helpers for the calendar |
| `supabase/schema.sql` | Tables, security rules and the photo bucket |
| `public/images/*` | Photos (replace these with your own) |

Sections, in order: hero slideshow, about, occasions, facilities with counters,
gallery, pricing, availability calendar, testimonials, enquiry form, map and
footer. A gold loader plays once per visit (`sessionStorage`). WhatsApp and call
buttons float on every screen.

## Owner panel

Open `/admin` and sign in.

- **Details** — owner name, phone, WhatsApp, email, address, about text, hero line.
- **Prices** — the daily rent cards.
- **Reviews** — add, edit or remove testimonials.
- **Photos** — drag and drop photos, choose a category, delete photos.
- **Booked dates** — tap a date to mark it booked or free.
- **Enquiries** — read form submissions and reply on WhatsApp.

### Without Supabase (demo mode)

Leave the Supabase keys empty. The site still works. The owner password is
`vididhi2026` (change it with `VITE_ADMIN_PASSCODE`). All changes and enquiries
are kept in that browser only. Use it to try the site, not for real guests.

### With Supabase (live mode)

1. Make a free project at [supabase.com](https://supabase.com).
2. Open **SQL Editor**, paste all of `supabase/schema.sql` and run it.
3. Open **Authentication → Users → Add user**. Make the owner's login, for
   example `vasureddipalli85@gmail.com`, with a strong password.
4. Open **Project Settings → API** and copy the project URL and the `anon` key.
5. Copy `.env.example` to `.env` and fill in:

   ```sh
   VITE_SUPABASE_URL=https://xxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGci...   # anon/public key only
   ```

6. Restart `npm run dev`. Sign in at `/admin` with the email and password from
   step 3.

Never put the `service_role` key in the site. Only the `anon` key is public.

## Change the content

Two ways:

1. **Owner panel** — changes are saved to Supabase and show on the site at once.
2. **Code** — edit `src/content.ts` (name, address, phone, prices, facilities,
   occasions, testimonials). That file is the default for a fresh database.

To change the phone number in one place, edit `contact.phone` and
`contact.whatsapp` in `src/content.ts` or in the owner panel.

### Replace the photos

Put your photos in `public/images/` and either upload them in **Photos** in the
panel, or change `defaultGallery` in `src/content.ts`.

Keep photos under about 300 KB and 1600 px wide. Most phone galleries can
resize before sharing. The current photos are placeholders except
`room-1.jpg`, which is the owner's own photo.

## SEO

`index.html` holds the title, description, Open Graph tags, Twitter card and the
`EventVenue` schema (address, phone, hours, facilities). Update the canonical URL
and the Open Graph image once the site has a domain.

## Deploy

The build output is a static site plus one Cloudflare Worker that serves it.

**Vercel**

1. Push the folder to GitHub.
2. Import the repo in Vercel. Framework preset: Vite. Build: `npm run build`.
3. Add the `VITE_*` environment variables in Vercel → Settings → Environment
   Variables. Redeploy.

**Netlify**

1. Push the folder to GitHub and import it in Netlify.
2. Build command `npm run build`, publish directory `dist/client`.
3. Add the `VITE_*` variables in Site settings → Environment variables.

**Cloudflare / Freebuff Sites**

`deploy.json` already points at the build. Run `npm run build`, then deploy the
`sites` output with the Sites tool.

## Notes

- The calendar treats a date with no record as free. Booked dates come from the
  `bookings` table (or browser storage in demo mode).
- The enquiry form saves the entry first, then opens WhatsApp with a filled
  message. If the pop-up is blocked, the thank-you screen has a WhatsApp button.
- Prices, capacity (300 guests) and the sample reviews are placeholders. Change
  them before you publish.
