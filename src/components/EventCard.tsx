import { Link } from 'react-router-dom';
import { CalendarDays, Clock, MapPin, MessageCircle } from 'lucide-react';
import type { PartyEvent } from '../config/eventsConfig';
import { eventWeekday } from '../config/eventsConfig';
import { ticketCategories } from '../config/ticketConfig';
import { waLink, locationEnquiryMessage } from '../utils/whatsapp';

/**
 * Editorial event card used on the home page — premium, image-led.
 * City and party hours are shown here; the exact venue location is
 * shared on WhatsApp via the "Know location" link.
 */
export default function EventCard({ event }: { event: PartyEvent }) {
  return (
    <article className="card-raise group flex flex-col overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-charcoal/5">
      {/* Image */}
      <div className="relative overflow-hidden">
        <img
          src={event.image}
          alt={event.imageAlt}
          loading="lazy"
          className="img-zoom aspect-[4/3] w-full object-cover sm:aspect-[16/10]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-wine/80 via-wine/10 to-transparent" />
        <span className="absolute left-5 top-5 rounded-full bg-crimson px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-ivory shadow-glow">
          Event {event.order}
        </span>
        <div className="absolute bottom-4 left-5 right-5">
          <p className="text-[11px] font-bold uppercase tracking-widest2 text-champagne">
            {event.dateDisplay}
          </p>
          <h3 className="mt-1 font-display text-3xl leading-none text-ivory sm:text-4xl">
            {event.name}
          </h3>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="font-serif text-lg italic text-oxblood">{event.headline}</p>
        <p className="mt-3 text-[15px] leading-relaxed text-charcoal/70">{event.description}</p>

        {/* Details */}
        <dl className="mt-5 space-y-2.5 border-t border-charcoal/10 pt-5 text-sm">
          <div className="flex items-center gap-2.5">
            <CalendarDays size={16} className="shrink-0 text-crimson" aria-hidden="true" />
            <dt className="sr-only">Date</dt>
            <dd className="font-semibold text-charcoal">
              {event.dateDisplay} · {eventWeekday(event)}
            </dd>
          </div>
          <div className="flex items-center gap-2.5">
            <MapPin size={16} className="shrink-0 text-crimson" aria-hidden="true" />
            <dt className="sr-only">Location</dt>
            <dd className="font-semibold text-charcoal">{event.venue ?? 'Jaipur, Rajasthan'}</dd>
          </div>
          <div>
            <a
              href={waLink(locationEnquiryMessage(event))}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-[26px] inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-crimson underline-offset-4 transition-colors hover:text-oxblood hover:underline"
            >
              <MessageCircle size={12} aria-hidden="true" />
              Know location on WhatsApp
            </a>
          </div>
          <div className="flex items-center gap-2.5">
            <Clock size={16} className="shrink-0 text-crimson" aria-hidden="true" />
            <dt className="sr-only">Timings</dt>
            <dd
              className={event.timings ? 'font-semibold text-charcoal' : 'text-charcoal/55 italic'}
            >
              {event.timings ?? 'Confirm timings on WhatsApp'}
            </dd>
          </div>
        </dl>

        {/* Ticket categories */}
        <div className="mt-5">
          <p className="text-[10px] font-bold uppercase tracking-widest2 text-charcoal/50">
            Ticket categories
          </p>
          <ul className="mt-2.5 flex flex-wrap gap-1.5">
            {ticketCategories.map((t) => (
              <li
                key={t.id}
                className="rounded-full border border-oxblood/25 bg-ivory px-3 py-1 text-[11px] font-semibold text-oxblood"
              >
                {t.name}
              </li>
            ))}
          </ul>
        </div>

        {/* Actions */}
        <div className="mt-7 flex flex-col gap-3 pt-1 sm:flex-row">
          <Link to={`/events/${event.id}#tickets`} className="btn btn-crimson btn-lg flex-1">
            Book Your Passes
          </Link>
          <Link to={`/events/${event.id}`} className="btn btn-ink btn-lg flex-1">
            More Details
          </Link>
        </div>
      </div>
    </article>
  );
}
