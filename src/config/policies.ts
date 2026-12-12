/**
 * ============================================================
 * PARTYPULSE JAIPUR — POLICY PAGES CONTENT
 * ------------------------------------------------------------
 * Legal / policy pages linked in the footer. Content is
 * written to be honest about the WhatsApp booking model:
 * the organiser confirms specifics (pricing, refunds, entry
 * rules) in the WhatsApp conversation.
 * ============================================================
 */

export interface PolicySection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface Policy {
  slug: string;
  title: string;
  intro: string;
  updated: string;
  sections: PolicySection[];
}

export const policies: Policy[] = [
  {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    updated: 'December 2026',
    intro:
      'PARTYPULSE JAIPUR is built to be light on data. There are no accounts, no logins and no tracking scripts on this website. Here is exactly what happens with information when you use the site and contact us on WhatsApp.',
    sections: [
      {
        heading: 'What we do NOT collect',
        bullets: [
          'No mandatory user accounts, registration or OTP verification.',
          'No unnecessary personal-information forms.',
          'No forced email subscriptions or newsletters.',
          'No hidden tracking or advertising scripts.',
          'No unnecessary data storage on this website.',
        ],
      },
      {
        heading: 'What is shared when you contact us on WhatsApp',
        paragraphs: [
          'Booking happens through a WhatsApp conversation that you start and control. When you message us, WhatsApp shares your phone number and whatever you choose to include in your message (such as your name, event, ticket category and quantity) with the event organiser.',
          'That information is used only to manage your enquiry and booking. Please avoid sharing sensitive information that is not needed for your booking.',
        ],
      },
      {
        heading: 'Photography & promotional content',
        paragraphs: [
          'We only use licensed, owned or consented photographs on this website and in our campaigns. Guests who do not wish to appear in promotional content can say so to the team at any event, and their choice is respected.',
        ],
      },
      {
        heading: 'Questions or requests',
        paragraphs: [
          'If you have a privacy question or want information about your booking removed from our records, message the organiser on WhatsApp at +91 9772847957 and it will be handled personally.',
        ],
      },
    ],
  },
  {
    slug: 'photography-policy',
    title: 'Event Photography Policy',
    updated: 'December 2026',
    intro:
      'Nightlife is about moments — and we photograph those moments carefully and respectfully. This policy explains how photography and filming work at PARTYPULSE JAIPUR experiences.',
    sections: [
      {
        heading: 'At our events',
        bullets: [
          'Event photography and filming policies for each event are made clearly available by the organiser.',
          'Guests who do not wish to appear in photos or promotional content can inform the team at the venue — their preference is respected.',
          'No facial recognition or identity tracking is used, ever.',
        ],
      },
      {
        heading: 'On this website',
        bullets: [
          'Only licensed, owned or consented photographs are published.',
          'No identifiable guest is displayed without appropriate permission.',
          'Some visuals on this website are stylised campaign imagery created to communicate the atmosphere of our experiences — they are not presented as verified photos of previous real events.',
        ],
      },
      {
        heading: 'Requests',
        paragraphs: [
          'If a photo of you has been published and you would like it removed, message the organiser on WhatsApp with the details and it will be actioned promptly.',
        ],
      },
    ],
  },
  {
    slug: 'terms-and-conditions',
    title: 'Terms & Conditions',
    updated: 'December 2026',
    intro:
      'These terms explain how booking and entry work for PARTYPULSE JAIPUR experiences. By booking, you agree to the points below.',
    sections: [
      {
        heading: 'Bookings',
        bullets: [
          'All bookings are made through WhatsApp enquiries initiated by you on this website.',
          'A WhatsApp enquiry is not a confirmed ticket. A booking is confirmed only after the organiser shares availability and payment details, payment is completed and the organiser confirms the booking.',
          'Ticket categories, pricing and inclusions for each event are shared by the organiser on WhatsApp before payment.',
        ],
      },
      {
        heading: 'Entry',
        bullets: [
          'Entry is subject to the event organiser\u2019s and venue\u2019s entry rules, including valid identification and age verification where required.',
          'Age eligibility is confirmed per event and venue — check the exact requirement on WhatsApp before booking.',
          'The organiser reserves the right of admission, including for safety and security reasons.',
        ],
      },
      {
        heading: 'Conduct',
        bullets: [
          'All guests are expected to celebrate respectfully: respect personal boundaries, consent and fellow guests at all times.',
          'Guests who behave in a way that compromises the comfort or safety of others may be asked to leave without a refund.',
        ],
      },
    ],
  },
  {
    slug: 'cancellation-and-refund-policy',
    title: 'Cancellation & Refund Policy',
    updated: 'December 2026',
    intro:
      'Plans change — we get it. Because every event has its own venue, capacity and partner arrangements, the exact cancellation and refund terms are shared clearly by the organiser before you pay.',
    sections: [
      {
        heading: 'Before you pay',
        bullets: [
          'The organiser shares the event\u2019s cancellation, refund and transfer terms along with the booking and payment details on WhatsApp.',
          'If those terms are not acceptable to you, simply do not proceed with payment.',
        ],
      },
      {
        heading: 'After you pay',
        bullets: [
          'Once a booking is confirmed, the cancellation and refund terms shared at the time of booking apply.',
          'For changes, reschedules or cancellations, message the organiser directly on WhatsApp at +91 9772847957 with your booking details.',
        ],
      },
      {
        heading: 'Event changes by the organiser',
        paragraphs: [
          'In the rare case that the organiser changes an event significantly (date or venue), guests with confirmed bookings are informed on WhatsApp and offered the updated details or a resolution as per the terms shared at booking.',
        ],
      },
    ],
  },
];

export function getPolicyBySlug(slug: string | undefined): Policy | undefined {
  return policies.find((p) => p.slug === slug);
}
