import { useState } from 'react';
import { Minus, Plus, MessageCircle, ShieldCheck, Ban } from 'lucide-react';
import type { PartyEvent } from '../config/eventsConfig';
import { ticketCategories } from '../config/ticketConfig';
import { waLink, eventBookingMessage } from '../utils/whatsapp';

function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price);
}

/**
 * Ticket selection + WhatsApp booking for a specific event.
 * No login, no signup — each category books directly into a
 * pre-filled WhatsApp chat via wa.me.
 */
export default function TicketPicker({ event }: { event: PartyEvent }) {
  const [qty, setQty] = useState<Record<string, number>>(() =>
    Object.fromEntries(ticketCategories.map((t) => [t.id, 1])),
  );

  return (
    <div>
      {/* No-login note */}
      <div className="mb-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] font-bold uppercase tracking-[0.14em] text-champagne/80">
        <span className="inline-flex items-center gap-1.5">
          <Ban size={13} aria-hidden="true" /> No login
        </span>
        <span className="inline-flex items-center gap-1.5">No signup</span>
        <span className="inline-flex items-center gap-1.5">No OTP</span>
        <span className="inline-flex items-center gap-1.5">
          <MessageCircle size={13} aria-hidden="true" /> You press send
        </span>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {ticketCategories.map((t) => {
          const quantity = qty[t.id] ?? 1;
          return (
            <article
              key={t.id}
              className="card-raise flex flex-col rounded-3xl border border-ivory/10 bg-gradient-to-b from-wine/70 to-charcoal p-6 sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl tracking-wide text-ivory">{t.name}</h3>
                  <p className="mt-1 font-serif text-sm italic text-champagne">{t.tagline}</p>
                </div>
                <div className="text-right">
                  {t.price !== null ? (
                    <p className="font-display text-2xl text-champagne">{formatPrice(t.price)}</p>
                  ) : (
                    <p className="rounded-full border border-champagne/30 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-champagne/90">
                      Price on WhatsApp
                    </p>
                  )}
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-ivory/70">{t.description}</p>

              {t.benefits.length > 0 ? (
                <ul className="mt-4 space-y-1.5">
                  {t.benefits.map((b) => (
                    <li key={b} className="text-sm text-ivory/70">
                      · {b}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-xs italic text-ivory/50">
                  Inclusions are shared by the organiser on WhatsApp before payment.
                </p>
              )}

              {/* Quantity + book */}
              <div className="mt-auto flex items-center gap-4 pt-6">
                <div className="flex items-center rounded-full border border-ivory/20">
                  <button
                    type="button"
                    onClick={() => setQty((q) => ({ ...q, [t.id]: Math.max(1, quantity - 1) }))}
                    className="flex h-11 w-11 items-center justify-center rounded-full text-ivory/80 transition-colors hover:text-champagne"
                    aria-label={`Decrease ${t.name} quantity`}
                  >
                    <Minus size={16} aria-hidden="true" />
                  </button>
                  <span
                    className="min-w-7 text-center font-display text-xl text-ivory"
                    aria-live="polite"
                    aria-label={`${t.name} quantity`}
                  >
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setQty((q) => ({ ...q, [t.id]: Math.min(t.maxQty, quantity + 1) }))
                    }
                    className="flex h-11 w-11 items-center justify-center rounded-full text-ivory/80 transition-colors hover:text-champagne"
                    aria-label={`Increase ${t.name} quantity`}
                  >
                    <Plus size={16} aria-hidden="true" />
                  </button>
                </div>

                <a
                  href={waLink(eventBookingMessage(event, t.name, quantity))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-crimson flex-1 py-3 text-xs sm:text-sm"
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  Book Now
                </a>
              </div>
            </article>
          );
        })}
      </div>

      {/* Honest booking disclaimer */}
      <div className="mt-8 rounded-3xl border border-champagne/20 bg-oxblood/40 p-6 sm:p-7">
        <div className="flex items-start gap-3.5">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-champagne text-charcoal">
            <ShieldCheck size={17} aria-hidden="true" />
          </span>
          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.14em] text-champagne">
              How booking works
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-ivory/75">
              Tapping BOOK NOW opens WhatsApp with your event, ticket category and quantity already
              written — you simply press Send. A WhatsApp enquiry is{' '}
              <span className="font-bold text-ivory">not a confirmed ticket</span> until the
              organiser shares availability, you complete payment and the organiser confirms your
              booking. Pricing and inclusions are always shared before you pay anything.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
