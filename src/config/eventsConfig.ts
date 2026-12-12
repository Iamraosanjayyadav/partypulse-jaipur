/**
 * ============================================================
 * PARTYPULSE JAIPUR — EVENTS CONFIGURATION
 * ------------------------------------------------------------
 * To publish the next party:
 *   1. Copy an event object, update the details below.
 *   2. Drop the new cover photo into src/assets/img/ and import it.
 *   3. Anything left as `null` renders as a "shared on WhatsApp" state —
 *      the site never invents venue, artist, price or availability details.
 * ============================================================
 */

import christmasImg from '../assets/img/event-christmas.jpg';
import nyeImg from '../assets/img/event-nye.jpg';

export interface PartyEvent {
  /** URL slug, e.g. /events/christmas-night-2026 */
  id: string;
  /** Card index shown on the editorial layout */
  order: string;
  name: string;
  /** Title-case event name used inside pre-filled WhatsApp messages */
  waName: string;
  /** Emoji used inside the pre-filled WhatsApp message */
  waEmoji: string;
  /**
   * Pre-filled WhatsApp message style:
   * - 'itemised' → "Event: …" list (Christmas template)
   * - 'sentence' → event name woven into the sentence (New Year's Eve template)
   */
  waStyle: 'itemised' | 'sentence';
  dateDisplay: string;
  /** ISO date (YYYY-MM-DD) */
  dateISO: string;
  headline: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Exact venue name — the site shows "Jaipur, Rajasthan" and shares the exact
   *  location on WhatsApp. Set only once confirmed by the venue/organiser. */
  venue: string | null;
  /** e.g. "6:00 PM – 4:00 AM" */
  timings: string | null;
  /** DJ / music information — set only once confirmed */
  music: string | null;
  /** Verified facilities only — remove anything not actually offered */
  facilities: string[];
  /** Dress code, when applicable */
  dressCode: string | null;
  /** Age restriction — confirmed per event and venue, never assumed */
  ageRestriction: string | null;
}

export const events: PartyEvent[] = [
  {
    id: 'christmas-night-2026',
    order: '01',
    name: 'CHRISTMAS NIGHT 2026',
    waName: 'Christmas Night 2026',
    waEmoji: '🥀',
    waStyle: 'itemised',
    dateDisplay: '25 December 2026',
    dateISO: '2026-12-25',
    headline: 'A LITTLE MAGIC. A LOT OF MEMORIES.',
    description:
      'Celebrate Christmas with beautiful music, festive moments, stylish company and an unforgettable nightlife atmosphere.',
    image: christmasImg,
    imageAlt:
      'Elegant Christmas celebration at a luxury nightclub with crimson and gold festive styling, guests raising champagne glasses',
    venue: null,
    timings: '6:00 PM – 4:00 AM',
    music: null,
    facilities: [],
    dressCode: null,
    ageRestriction: null,
  },
  {
    id: 'new-years-eve-2026',
    order: '02',
    name: "NEW YEAR'S EVE 2026",
    waName: "New Year's Eve 2026",
    waEmoji: '❤️‍🔥',
    waStyle: 'sentence',
    dateDisplay: '31 December 2026',
    dateISO: '2026-12-31',
    headline: 'ONE NIGHT. A THOUSAND MEMORIES.',
    description:
      'Welcome the New Year surrounded by music, celebration, amazing people and extraordinary nightlife energy.',
    image: nyeImg,
    imageAlt:
      'New Year countdown party in an upscale nightclub with golden confetti, crimson lighting and an elegant celebrating crowd',
    venue: null,
    timings: '6:00 PM – 4:00 AM',
    music: null,
    facilities: [],
    dressCode: null,
    ageRestriction: null,
  },
];

export function getEventById(id: string | undefined): PartyEvent | undefined {
  return events.find((e) => e.id === id);
}

/** Weekday computed from the ISO date so it can never be wrong. */
export function eventWeekday(event: PartyEvent): string {
  try {
    return new Intl.DateTimeFormat('en-IN', { weekday: 'long', timeZone: 'Asia/Kolkata' }).format(
      new Date(`${event.dateISO}T20:00:00+05:30`),
    );
  } catch {
    return '';
  }
}
