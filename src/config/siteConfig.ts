/**
 * ============================================================
 * PARTYPULSE JAIPUR — SITE CONFIGURATION
 * ------------------------------------------------------------
 * Edit this file to update brand details, contact information
 * and social links. No redesign required.
 * ============================================================
 */

export const siteConfig = {
  brand: {
    /** Official brand name */
    name: 'PARTYPULSE JAIPUR',
    nameTop: 'PARTYPULSE',
    nameBottom: 'JAIPUR',
    /** Brand tagline used in footer & signatures */
    tagline: 'JAIPUR AFTER DARK',
    signature: 'FEEL THE NIGHT. LIVE THE MOMENT.',
    heroLabel: "JAIPUR'S NIGHTLIFE DESTINATION",
    city: 'Jaipur, Rajasthan',
    category: 'Luxury Nightlife & Party Experiences',
  },

  contact: {
    /** Official WhatsApp booking number (digits only, with country code) */
    whatsappNumber: '919772847957',
    /** Display format used across the website */
    whatsappDisplay: '+91 97728 47957',
  },

  social: {
    /** Official Instagram profile — @partypulsejaipur */
    instagramUrl: 'https://www.instagram.com/partypulsejaipur',
    instagramHandle: '@partypulsejaipur',
  },

  /** Primary navigation */
  nav: [
    { label: 'Home', to: '/' },
    { label: 'Events', to: '/#events' },
    { label: 'Gallery', to: '/#gallery' },
    { label: 'About', to: '/#about' },
    { label: 'Contact', to: '/#contact' },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
