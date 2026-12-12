/**
 * ============================================================
 * PARTYPULSE JAIPUR — TICKET CONFIGURATION
 * ------------------------------------------------------------
 * Categories, prices and benefits are shown exactly as
 * configured here. A `null` price renders as "Price to be
 * confirmed" — never display an invented price.
 * ============================================================
 */

export interface TicketCategory {
  id: string;
  name: string;
  tagline: string;
  description: string;
  /** Price in INR. Keep null until the organiser confirms pricing. */
  price: number | null;
  /** Included benefits. Keep empty until confirmed; remove any benefit not actually offered. */
  benefits: string[];
  /** Maximum quantity selectable per booking message */
  maxQty: number;
}

export const ticketCategories: TicketCategory[] = [
  {
    id: 'general-entry',
    name: 'General Entry',
    tagline: 'Feel the floor',
    description: 'Standard entry to the main experience — music, dance floor and the full party atmosphere.',
    price: null,
    benefits: [],
    maxQty: 10,
  },
  {
    id: 'couple-pass',
    name: 'Couple Pass',
    tagline: 'Better together',
    description: 'Entry for two — designed for couples who want to celebrate the night side by side.',
    price: null,
    benefits: [],
    maxQty: 5,
  },
  {
    id: 'vip-entry',
    name: 'VIP Entry',
    tagline: 'Elevated evenings',
    description: 'A premium way to experience the night, with elevated comforts where available.',
    price: null,
    benefits: [],
    maxQty: 6,
  },
  {
    id: 'group-pass',
    name: 'Group Pass',
    tagline: 'Bring your people',
    description: 'One booking for the whole crew — ideal for friend groups celebrating together.',
    price: null,
    benefits: [],
    maxQty: 6,
  },
  {
    id: 'exclusive-table',
    name: 'Exclusive Table / VIP Lounge',
    tagline: 'Your own corner of the night',
    description: 'A reserved table or lounge experience for your circle, where the venue offers it.',
    price: null,
    benefits: [],
    maxQty: 2,
  },
];
