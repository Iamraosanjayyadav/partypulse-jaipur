import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { waLink, generalEnquiryMessage } from '../utils/whatsapp';

const faqs: { q: string; a: string }[] = [
  {
    q: 'How can I book tickets?',
    a: 'Pick your event on this website, choose a ticket category and quantity, then tap BOOK NOW. WhatsApp opens with your enquiry already written — press Send and the organiser takes it from there. No forms, no queues.',
  },
  {
    q: 'Do I need to create an account?',
    a: 'No. PARTYPULSE JAIPUR has no accounts, no login, no signup and no OTP. Your booking is simply a WhatsApp conversation that you start and control.',
  },
  {
    q: 'How will my booking be confirmed?',
    a: 'Your booking is confirmed by the organiser after payment is completed and verified over WhatsApp. A WhatsApp enquiry is the start of the process — it is not a confirmed ticket until the organiser confirms your payment and booking.',
  },
  {
    q: 'What ticket categories are available?',
    a: 'Typically: General Entry, Couple Pass, VIP Entry, Group Pass and Exclusive Table / VIP Lounge. The categories available for a specific event — with pricing and inclusions — are always shared by the organiser on WhatsApp before you pay.',
  },
  {
    q: 'Where is the event venue?',
    a: "All our events happen in Jaipur, Rajasthan. The exact venue location is shared personally on WhatsApp when you book — or tap 'Know location on WhatsApp' on any event and we'll send it to you right there.",
  },
  {
    q: 'What are the event timings?',
    a: 'Every night runs from 6:00 PM in the evening to 4:00 AM in the morning. The exact entry schedule for your event is confirmed with you on WhatsApp when you book.',
  },
  {
    q: 'Can couples and groups book together?',
    a: 'Yes. Couple Passes and Group Passes exist exactly for that. Mention your group size in your WhatsApp message and the organiser will suggest the best category for your crew.',
  },
  {
    q: 'What is the age restriction?',
    a: 'Age eligibility depends on the specific event and venue rules and is confirmed by the organiser — never assumed. Please verify the age requirement on WhatsApp before booking, and carry valid ID if the venue requires age verification at entry.',
  },
  {
    q: 'What is the dress code?',
    a: 'Dress code details, when they apply to an event, are shared by the organiser on WhatsApp. As a rule of thumb, think elegant evening wear — the nights are styled to be worth dressing up for.',
  },
  {
    q: 'What is the cancellation and refund policy?',
    a: 'The exact cancellation, refund and transfer terms for your event are shared by the organiser along with the booking and payment details on WhatsApp. You can also read the Cancellation & Refund Policy page linked in the footer.',
  },
  {
    q: 'How is guest privacy respected?',
    a: 'This website has no accounts, no tracking scripts and stores no personal data. You choose exactly what to share in your WhatsApp chat. Photography follows our Event Photography Policy — guests can always opt out of appearing in promotional content.',
  },
];

export default function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-20 bg-ivory">
      <div className="container-x section-pad">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="FAQ"
              title="Before You Book."
              sub="Straight answers, no fine print. Anything not yet final for an event is shared personally by the organiser on WhatsApp."
              tone="light"
            />
            <Reveal delay={150}>
              <a
                href={waLink(generalEnquiryMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ink btn-lg mt-8"
              >
                Ask on WhatsApp
              </a>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-charcoal/10 overflow-hidden rounded-3xl border border-charcoal/10 bg-white shadow-[0_10px_40px_-24px_rgba(38,10,20,0.25)]">
              {faqs.map((item, i) => {
                const open = openIdx === i;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenIdx(open ? null : i)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-ivory/60 sm:px-7"
                      aria-expanded={open}
                    >
                      <span className="text-[15px] font-bold text-charcoal sm:text-base">
                        {item.q}
                      </span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                          open ? 'rotate-180 bg-crimson text-ivory' : 'bg-ivory text-oxblood'
                        }`}
                      >
                        <ChevronDown size={16} strokeWidth={2} aria-hidden="true" />
                      </span>
                    </button>
                    <div className={`acc-body ${open ? 'open' : ''}`}>
                      <div className="acc-inner">
                        <p className="px-6 pb-6 text-[15px] leading-relaxed text-charcoal/70 sm:px-7">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
