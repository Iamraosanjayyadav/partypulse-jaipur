# PARTYPULSE JAIPUR — Website

Premium nightlife & party booking website. React + Vite + TypeScript + Tailwind CSS.
All bookings happen through WhatsApp — no backend, no accounts, no tracking.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build → dist/
```

## Editing content (no redesign needed)

Everything the organiser needs to update lives in `src/config/`:

| File | What it controls |
| --- | --- |
| `siteConfig.ts` | Brand name, tagline, WhatsApp number, Instagram URL/handle, navigation |
| `eventsConfig.ts` | Every event: name, date, headline, description, cover image, venue, timings, music, facilities, dress code, age restriction |
| `ticketConfig.ts` | Ticket categories, prices, benefits, max quantities |
| `policies.ts` | Privacy Policy, Photography Policy, Terms, Cancellation & Refund pages |

### Publishing the next party

1. Add the new cover photo to `src/assets/img/` and import it at the top of `eventsConfig.ts`.
2. Copy an existing event object in `eventsConfig.ts`, change the `id` (slug), details and image.
3. Fill `venue`, `timings`, `music`, `facilities`, `dressCode`, `ageRestriction` **only once confirmed**.
   Anything left `null` renders as an honest "To be announced — confirm on WhatsApp" state.
4. Set ticket prices in `ticketConfig.ts` (`price: null` shows "Price to be confirmed").
5. Set your Instagram profile in `siteConfig.ts` (`social.instagramUrl`, `social.instagramHandle`).
   Until then the site shows "coming soon" instead of a fake link.

### Changing the WhatsApp number

Edit `siteConfig.ts → contact.whatsappNumber` (digits only, with country code).
Every booking button across the site updates automatically via `src/utils/whatsapp.ts`.

## How booking works

1. Visitor opens an event → picks a ticket category → sets quantity.
2. BOOK NOW opens `https://wa.me/919772847957?text=…` with the event, category and
   quantity pre-filled (via `encodeURIComponent`).
3. The visitor presses Send themselves. A booking is confirmed only after the
   organiser verifies payment — the site says this clearly in several places.

## Structure

```
src/
  assets/img/       AI-generated campaign photography (replaceable with owned/licensed photos)
  components/       Navbar, Footer, StickyBookCta, EventCard, TicketPicker, Lightbox, Logo…
  sections/         Hero, Events, Experience, Features, Gallery, Privacy, Safety, Why,
                    Instagram, FAQ, FinalCta
  pages/            HomePage, EventDetailPage (/events/:id), PolicyPage (/policies/:slug)
  config/           siteConfig, eventsConfig, ticketConfig, policies
  utils/            whatsapp.ts (link builder + message templates)
  styles/           global.css (design system, buttons, reveal animations)
```

## Notes

- Photography in `src/assets/img/` is **stylised campaign imagery**, presented as such —
  never claim it as photos of past real events. Replace with owned/licensed event
  photography when available.
- `public/og-image.jpg` is the social sharing preview — replace when you have brand artwork.
- Animations respect `prefers-reduced-motion`; images lazy-load below the fold.
