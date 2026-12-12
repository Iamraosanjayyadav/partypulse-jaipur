/**
 * ============================================================
 * PARTYPULSE JAIPUR — WHATSAPP BOOKING UTILITY
 * ------------------------------------------------------------
 * Builds wa.me deep links with encodeURIComponent so every
 * booking CTA opens WhatsApp (app on Android/iOS, WhatsApp
 * Web on desktop) with the correct pre-filled enquiry.
 *
 * The visitor always presses Send themselves — the site never
 * sends anything automatically.
 * ============================================================
 */

import { siteConfig } from '../config/siteConfig';
import type { PartyEvent } from '../config/eventsConfig';

/** Build a wa.me URL with an encoded, pre-filled message. */
export function waLink(message: string): string {
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** General enquiry (nav CTA, sticky CTA, final CTA). */
export function generalEnquiryMessage(): string {
  return [
    'Hello PARTYPULSE JAIPUR! ❤️‍🔥',
    '',
    'I am interested in booking passes.',
    '',
    'Please share details of upcoming events, ticket categories, pricing and availability.',
  ].join('\n');
}

/**
 * Event-specific booking enquiry with category + quantity.
 *
 * Two brand-approved templates, chosen per event via `waStyle`:
 * - 'itemised' (Christmas template):
 *     Hello PARTYPULSE JAIPUR! 🥀
 *
 *     I am interested in booking tickets.
 *
 *     Event: Christmas Night 2026
 *     Ticket Category: Couple Pass
 *     Quantity: 1
 *
 *     Please share availability, ticket pricing and payment details.
 *
 * - 'sentence' (New Year's Eve template):
 *     Hello PARTYPULSE JAIPUR! ❤️‍🔥
 *
 *     I want to book tickets for New Year's Eve 2026.
 *
 *     Ticket Category: VIP Entry
 *     Quantity: 2
 *
 *     Please share the booking and payment details.
 */
export function eventBookingMessage(event: PartyEvent, categoryName: string, quantity: number): string {
  if (event.waStyle === 'sentence') {
    return [
      `Hello PARTYPULSE JAIPUR! ${event.waEmoji}`,
      '',
      `I want to book tickets for ${event.waName}.`,
      '',
      `Ticket Category: ${categoryName}`,
      `Quantity: ${quantity}`,
      '',
      'Please share the booking and payment details.',
    ].join('\n');
  }

  return [
    `Hello PARTYPULSE JAIPUR! ${event.waEmoji}`,
    '',
    'I am interested in booking tickets.',
    '',
    `Event: ${event.waName}`,
    `Ticket Category: ${categoryName}`,
    `Quantity: ${quantity}`,
    '',
    'Please share availability, ticket pricing and payment details.',
  ].join('\n');
}

/** Event-level enquiry (before a specific category is chosen). */
export function eventEnquiryMessage(event: PartyEvent): string {
  if (event.waStyle === 'sentence') {
    return [
      `Hello PARTYPULSE JAIPUR! ${event.waEmoji}`,
      '',
      `I want to book tickets for ${event.waName}.`,
      '',
      'Please share the available ticket categories, pricing and payment details.',
    ].join('\n');
  }

  return [
    `Hello PARTYPULSE JAIPUR! ${event.waEmoji}`,
    '',
    'I am interested in booking tickets.',
    '',
    `Event: ${event.waName}`,
    '',
    'Please share the available ticket categories, pricing and payment details.',
  ].join('\n');
}

/** Venue-location enquiry — the exact venue is shared only on WhatsApp. */
export function locationEnquiryMessage(event: PartyEvent): string {
  return [
    `Hello PARTYPULSE JAIPUR! ${event.waEmoji}`,
    '',
    `I want to know the location for ${event.waName}.`,
    '',
    'Please share the exact venue location and entry details.',
  ].join('\n');
}

/** Open WhatsApp in a new tab / app window. */
export function openWhatsApp(message: string): void {
  window.open(waLink(message), '_blank', 'noopener,noreferrer');
}
