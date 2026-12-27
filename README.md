# DETOX AUTO — Premium Detailing Website

A production-ready Next.js (App Router, JavaScript) website for **DETOX AUTO**, a premium automotive detailing studio: paint protection film, ceramic/graphene coatings, paint correction, sound damping, multi-brand servicing, premium wash, body shop, upgrades and accessories.

## Tech stack

- Next.js 15/16 App Router + JavaScript, external CSS only (no Tailwind / CSS-in-JS), one CSS file per section/page/component folder
- GSAP + ScrollTrigger (hero reveal, parallax), Framer Motion (nav overlay, booking wizard, lightbox, accordions), Lenis smooth scroll, Swiper (testimonials)
- React Hook Form + Zod validation, Lucide icons, `next/image`, `next/font` (Space Grotesk + Inter)
- `prefers-reduced-motion` respected throughout

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start
```

## Configure the business (no code edits needed)

Everything operational lives in **`src/data/siteConfig.js`**: phone, WhatsApp, email, address, hours, socials, stats, booking slots and the `pricingEnabled` flag. When `pricingEnabled` is `false`, packages show “Request a Quote” instead of invented prices — set it to `true` and add `price` values in `src/lib/validation.js` (`bookingPackages`) when real pricing is ready.

Navigation lives in `src/data/navigation.js`; the ten services in `src/data/services.js`.

## Booking & enquiry backend

- Wizard: `/book-appointment` (6 steps + review). API: `POST /api/bookings`.
- Enquiry forms post to `POST /api/enquiry` (honeypot spam check included).
- Both validate with shared Zod schemas (`src/lib/validation.js`) on client **and** server.
- Persistence/notifications go through `src/lib/booking.js`:
  - Default `BOOKING_ADAPTER=memory` keeps submissions in-process (dev adapter) and returns a real reference number.
  - To go live: implement the `"database"` branch (see comments in `booking.js`), set `BOOKING_ADAPTER=database`, and wire Resend/Twilio using env vars from `.env.example`. **Never commit secrets** — use `.env.local`.

## Images

Photoreal studio images live under `public/images/` (`hero/`, `services/`, `portfolio/`, `gallery/`, `before-after/`, `about/`, `workshop/`). Replace any file with your own licensed photography at the same path — no code changes required. Testimonial entries in `src/data/testimonials.js` are clearly marked placeholders to replace with verified reviews.

## Routes

`/` · `/about` · `/services` · `/services/[slug]` (×10) · `/our-work` · `/contact` · `/book-appointment` · `/privacy-policy` · `/terms` · automatic sitemap/robots.

## Cinematic motion system (GSAP + ScrollTrigger + Lenis)

Inspired by award-style detailing sites, the whole experience is scroll-driven:

- **Enter splash preloader** — letter-mask DETOX AUTO reveal over a slow-zoom hero photo, giant outlined % counter, curtain-lift exit that hands off to the hero's character-stagger intro.
- **Pinned horizontal tour** — "Inspect → Correct → Protect" pins on desktop and travels sideways with inner parallax + ghost type, progress hairline and a live 01/03 counter (stacks vertically on mobile / reduced-motion).
- **Services index** — numbered editorial rows with a cursor-following, velocity-tilting photo preview on desktop; tap-to-expand imagery on touch.
- **Scrub typography** — headings reveal word-by-word through masks (`data-split`); the statement fills word-by-word as you scroll (`data-scrub-words`).
- **Parallax & masks everywhere** — `data-parallax`, `data-clip` image reveals, gallery column drift, giant drifting outline words (`data-marquee-x`), marquee velocity skew (`data-skew`).
- **Micro-interactions** — magnetic CTAs (`data-magnetic`), cursor glow follower, hide-on-scroll header with scroll-progress hairline, process timeline that draws itself, before/after handle that sweeps itself on view.
- Lenis is synced to the GSAP ticker (`gsap.ticker` + `lagSmoothing(0)`); everything re-initialises per route and disables under `prefers-reduced-motion`.

### Cinematic layer 2 — hero & micro-interactions

- **Cinematic hero**: letterbox bars that retract on Enter, a pinned scroll-exit (backdrop scale/drift, content lift, giant word slide), a mouse-travelling studio spotlight, animated gradient shine on the accent headline, a rotating circular-text badge, and a bottom info strip (scroll cue · services · studio location).
- **Cursor labels**: the glow ring morphs into a filled chip reading VIEW / DRAG / OPEN / SCROLL over imagery (`data-cursor-label`).
- **Text scramble eyebrows**: section labels decode from random glyphs on scroll (`data-scramble`).
- **Spotlight cards** (Why Choose Us) glow under the cursor; **primary CTAs** get a shine sweep on hover; the services floating preview now tilts in 3D with cursor velocity.
- **Colour-wake imagery**: portfolio/gallery photos rest slightly desaturated and bloom to full colour on hover; statement + image-break sections lean with scroll velocity (`data-skew`).
- Booking success plays a stroke-drawn check animation.

## Professional audit pass (whole-site review)

- Fixed split-text gradient bug: accent words in split headlines now render blue per-word (`.split-accent`) instead of white.
- Fixed inner-page breadcrumbs (flex row) via shared `services.css`; they previously stacked vertically.
- Raised Statement scrub contrast (start opacity 0.26, earlier trigger).
- Approach tour images now `priority` (never blank); verified loading in-browser.
- Regenerated 7 portfolio photos matched to subjects (PPF install, beading, red GT correction, orange supercar, etc.) and corrected captions.
- New: back-to-top scroll-progress ring, route-transition curtain on navigation, mobile sticky booking bar on service pages, nav active-page state.
- `/services` now uses the cinematic numbered rows with cursor preview (heading hidden, page hero carries the H1).
- About: animated stats band, icon-led specialist roles, scrub Statement break. Contact: booking CTA strip. Booking: trust assurances row. Footer: microcopy line. Testimonial cards: equal-height + quote watermark.
- Hero: stronger giant-word stroke, stat text-shadow for legibility, bottom bar clears floating buttons.

## V3 — Awwwards-grade redesign + zero-backend enquiries

- **Hero**: Three.js (raw WebGL) domain-warped shader "liquid silk" in brand blues + drifting particles + cursor glow, layered over a generated studio photograph. Mixed fancy typography — solid caps, outlined caps, and an Instrument Serif italic gradient line — with per-character GSAP reveals, mouse spotlight/parallax, glass stat chips, rotating badge, side rail and compact bottom bar.
- **Preloader**: auto-completing native-app splash — rising brand letters, hairline progress bar, giant outlined counter, curtain lift into the hero.
- **Typography system**: Instrument Serif italic gradient accents (`.t-accent` / `.split-accent`) across all headings; tabular numerals.
- **Compact app feel**: tighter section rhythm, floating glass pill header, mobile bottom dock (Home · Services · Book FAB · Our Work · Contact), glass chips/cards, safe-area aware spacing.
- **Imagery**: 10 new cohesive navy-studio photographs (hero key visual, PPF/ceramic/graphene/detailing/sound/accessories services, studio team wide shot, redesigned before/after slider imagery).
- **Zero backend**: `/api` routes and the booking adapter were removed. `src/lib/notify.js` delivers every enquiry/booking client-side via (1) WhatsApp `wa.me` pre-filled message (opens on submit) and (2) EmailJS email to the studio. Configure via `NEXT_PUBLIC_WHATSAPP_NUMBER` + `NEXT_PUBLIC_EMAILJS_*` (see `.env.example`); a mailto fallback button appears until EmailJS keys are set.
