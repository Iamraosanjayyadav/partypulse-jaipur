import { Navigate, Link, useParams } from 'react-router-dom';
import type { ReactNode } from 'react';
import {
  ArrowLeft,
  CalendarDays,
  MapPin,
  Clock,
  Music2,
  Shirt,
  BadgeCheck,
  Sparkles,
  ChevronRight,
  MessageCircle,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import StickyBookCta from '../components/StickyBookCta';
import Footer from '../components/Footer';
import Reveal from '../components/Reveal';
import TicketPicker from '../components/TicketPicker';
import { getEventById, eventWeekday } from '../config/eventsConfig';
import { waLink, eventEnquiryMessage, locationEnquiryMessage } from '../utils/whatsapp';

function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof MapPin;
  label: string;
  value?: ReactNode;
}) {
  return (
    <div className="flex items-start gap-3.5 rounded-2xl border border-ivory/10 bg-charcoal/60 px-5 py-4">
      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-crimson/25 text-champagne ring-1 ring-crimson/40">
        <Icon size={16} aria-hidden="true" />
      </span>
      <div>
        <p className="text-[10px] font-bold uppercase tracking-widest2 text-champagne/80">
          {label}
        </p>
        {value ? (
          <p className="mt-1 text-[15px] font-semibold text-ivory">{value}</p>
        ) : (
          <p className="mt-1 text-[15px] italic text-ivory/55">
            Shared on WhatsApp when you book
          </p>
        )}
      </div>
    </div>
  );
}

export default function EventDetailPage() {
  const { eventId } = useParams();
  const event = getEventById(eventId);

  if (!event) {
    return <Navigate to="/" replace />;
  }

  const generalBooking = eventEnquiryMessage(event);

  return (
    <>
      <Navbar />

      <main className="bg-charcoal">
        {/* ===== Event hero ===== */}
        <section className="grain relative overflow-hidden">
          <img
            src={event.image}
            alt={event.imageAlt}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/60 to-charcoal/40" />

          <div className="container-x relative z-10 pb-16 pt-32 sm:pb-20 sm:pt-40">
            <Reveal>
              <Link
                to="/#events"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-ivory/70 transition-colors hover:text-champagne"
              >
                <ArrowLeft size={15} aria-hidden="true" />
                All Events
              </Link>
            </Reveal>

            <Reveal delay={100}>
              <p className="eyebrow mt-8 text-champagne">
                Event {event.order} · {event.dateDisplay} · {eventWeekday(event)}
              </p>
              <h1 className="display-xl mt-4 text-balance text-ivory">{event.name}</h1>
              <p className="mt-4 max-w-2xl font-serif text-xl italic text-champagne sm:text-2xl">
                {event.headline}
              </p>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-ivory/75 sm:text-lg">
                {event.description}
              </p>
              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row">
                <a
                  href={waLink(generalBooking)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-crimson btn-lg w-full sm:w-auto"
                >
                  Book Your Passes {event.waEmoji}
                </a>
                <a href="#tickets" className="btn btn-ghost btn-lg w-full sm:w-auto">
                  Select Tickets
                  <ChevronRight size={15} aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ===== Details ===== */}
        <section className="border-t border-ivory/5 bg-charcoal">
          <div className="container-x section-pad">
            <Reveal>
              <p className="eyebrow text-champagne">The Essentials</p>
              <h2 className="display-md mt-3 text-ivory">Everything You Need To Know.</h2>
            </Reveal>

            <Reveal delay={120}>
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <InfoRow icon={CalendarDays} label="Date" value={`${event.dateDisplay} · ${eventWeekday(event)}`} />
                <InfoRow
                  icon={MapPin}
                  label="Location"
                  value={
                    event.venue ?? (
                      <>
                        Jaipur, Rajasthan
                        <a
                          href={waLink(locationEnquiryMessage(event))}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1.5 flex w-fit items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-champagne underline-offset-4 transition-colors hover:text-ivory hover:underline"
                        >
                          <MessageCircle size={12} aria-hidden="true" />
                          Know location on WhatsApp
                        </a>
                      </>
                    )
                  }
                />
                <InfoRow icon={Clock} label="Timings" value={event.timings} />
                <InfoRow icon={Music2} label="Music & entertainment" value={event.music} />
                <InfoRow icon={Shirt} label="Dress code" value={event.dressCode} />
                <InfoRow icon={BadgeCheck} label="Age restriction" value={event.ageRestriction} />
              </div>
            </Reveal>

            <Reveal delay={180}>
              <div className="mt-6 grid gap-4 lg:grid-cols-2">
                {/* Entry rules */}
                <div className="rounded-3xl border border-ivory/10 bg-wine/40 p-6 sm:p-7">
                  <h3 className="text-xs font-bold uppercase tracking-widest2 text-champagne">
                    Entry rules
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ivory/75">
                    Final entry rules for this event — including ID requirements and any venue
                    policies — are shared by the organiser on WhatsApp at the time of booking. All
                    guests must follow the event organiser&rsquo;s entry rules.
                  </p>
                </div>

                {/* Verified facilities */}
                <div className="rounded-3xl border border-ivory/10 bg-wine/40 p-6 sm:p-7">
                  <h3 className="text-xs font-bold uppercase tracking-widest2 text-champagne">
                    Facilities at this event
                  </h3>
                  {event.facilities.length > 0 ? (
                    <ul className="mt-3 space-y-2">
                      {event.facilities.map((f) => (
                        <li
                          key={f}
                          className="inline-flex items-center gap-2 rounded-full border border-ivory/15 px-3.5 py-1.5 text-sm font-semibold text-ivory/80"
                        >
                          <Sparkles size={13} className="text-champagne" aria-hidden="true" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-3 text-[15px] italic leading-relaxed text-ivory/60">
                      Ask the organiser about the facilities and arrangements for this night on
                      WhatsApp — everything is confirmed with you before you book.
                    </p>
                  )}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ===== Tickets ===== */}
        <section id="tickets" className="scroll-mt-20 border-t border-ivory/5 bg-charcoal">
          <div className="container-x section-pad">
            <Reveal>
              <p className="eyebrow text-center text-champagne">Tickets</p>
              <h2 className="display-md mt-3 text-center text-ivory">
                Choose Your Night.{' '}
                <span className="text-champagne">Book In Seconds.</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-center text-base leading-relaxed text-ivory/65">
                Select a category, pick your quantity and tap BOOK NOW — WhatsApp opens with your
                enquiry ready to send.
              </p>
            </Reveal>

            <div className="mt-12">
              <TicketPicker event={event} />
            </div>
          </div>
        </section>

        {/* ===== Booking info ===== */}
        <section className="border-t border-ivory/5 bg-charcoal">
          <div className="container-x section-pad">
            <div className="grid gap-6 lg:grid-cols-3">
              <Reveal>
                <div className="h-full rounded-3xl border border-ivory/10 bg-wine/40 p-7">
                  <h3 className="font-display text-2xl tracking-wide text-ivory">
                    Cancellation & refunds
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ivory/70">
                    The cancellation, refund and transfer terms for this event are shared by the
                    organiser along with the booking and payment details on WhatsApp — before you
                    pay anything.
                  </p>
                  <Link
                    to="/policies/cancellation-and-refund-policy"
                    className="mt-4 inline-block text-xs font-bold uppercase tracking-[0.18em] text-champagne underline-offset-4 hover:underline"
                  >
                    Read the policy
                  </Link>
                </div>
              </Reveal>

              <Reveal delay={120}>
                <div className="h-full rounded-3xl border border-ivory/10 bg-wine/40 p-7">
                  <h3 className="font-display text-2xl tracking-wide text-ivory">
                    A safe, respectful night
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ivory/70">
                    Respect, consent and guest comfort come first at every experience. Guests who
                    do not wish to appear in event photography can simply inform the team at the
                    venue.
                  </p>
                  <Link
                    to="/policies/photography-policy"
                    className="mt-4 inline-block text-xs font-bold uppercase tracking-[0.18em] text-champagne underline-offset-4 hover:underline"
                  >
                    Photography policy
                  </Link>
                </div>
              </Reveal>

              <Reveal delay={240}>
                <div className="h-full rounded-3xl bg-crimson p-7 shadow-glow">
                  <h3 className="font-display text-2xl tracking-wide text-ivory">
                    Questions about this event?
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ivory/85">
                    Venue location, line-up, pricing — ask anything on WhatsApp and get a straight
                    answer from the organiser.
                  </p>
                  <a
                    href={waLink(generalBooking)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-champagne mt-5 py-3 text-xs"
                  >
                    Ask on WhatsApp
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <StickyBookCta />
      <Footer />
    </>
  );
}
