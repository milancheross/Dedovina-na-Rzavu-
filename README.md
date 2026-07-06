# Dedovina na Rzavu 1952

Premium vacation-rental website for **Dedovina na Rzavu 1952** — a private
riverside retreat on the Rzav near Arilje (Kruščica, Serbia). Built to drive
**direct reservations** instead of third-party platforms.

## Tech stack

- **Next.js 15** (App Router) · **React 19** · **TypeScript**
- **TailwindCSS** with a custom forest/river/wood brand palette
- **Framer Motion** (reveal / parallax / stagger) + **GSAP** (hero intro only)
- **shadcn/ui** primitives (Radix) · **Lucide** icons
- **React Hook Form** + **Zod** (shared client + server validation)
- `next/image`, `next/font`, dynamic `next/og` images

## Sections

Hero (drone video + floating booking widget) · About · Amenities · Gallery
(masonry + lightbox) · Cinematic video · Nearby attractions · Booking form ·
Reviews · FAQ · Map · Footer.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint     # eslint
npm run typecheck
```

## Project structure

```
app/                 App Router entry, metadata, SEO routes, API
  layout.tsx         Fonts, global metadata, OG/Twitter, JSON-LD
  page.tsx           Home page composition
  api/booking/       Reservation intake (Zod-validated)
  opengraph-image, icon, apple-icon   Dynamic images
  sitemap.ts, robots.ts, manifest.ts  SEO
components/
  common/            Section, Container, Reveal, RevealGroup
  layout/            Navbar, Footer
  sections/          Hero, About, Amenities, Gallery, VideoSection,
                     Nearby, Booking, BookingWidget, Reviews, FAQ, Map
  seo/               JsonLd (structured data)
  ui/                shadcn/ui primitives
config/site.ts       Single source of truth (brand, contact, geo, hours)
lib/                 utils, content data, booking Zod schema
public/              favicon + place for production media
```

## Customisation

- **Brand / contact / location:** edit `config/site.ts` — it feeds metadata,
  JSON-LD, footer, map and booking.
- **Content:** amenities, gallery, attractions, reviews and FAQ live in
  `lib/content.ts`.
- **Media:** gallery and hero use remote placeholders. Replace with production
  assets in `/public` (e.g. `/gallery/river-01.jpg`) and update the `src`
  values; `remotePatterns` in `next.config.ts` can then be trimmed.
- **Reservation delivery:** `app/api/booking/route.ts` validates and logs the
  request. Wire the marked `TODO` to an email service (Resend / Nodemailer)
  or CRM.

## SEO

Full metadata, OpenGraph + Twitter cards, JSON-LD (`LodgingBusiness`,
`FAQPage`, `BreadcrumbList`), sitemap, robots and web manifest. Update
`siteConfig.url` to the production domain before launch.

## Performance & accessibility

Home page prerenders as static HTML. Heavy video is click-to-load, images use
`next/image` with explicit sizing (low CLS), animations respect
`prefers-reduced-motion`, and the layout is mobile-first and responsive from
phone to ultrawide.
