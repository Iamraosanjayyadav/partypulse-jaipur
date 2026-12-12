import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import EventCard from '../components/EventCard';
import { events } from '../config/eventsConfig';

export default function Events() {
  return (
    <section id="events" className="scroll-mt-20 bg-ivory">
      <div className="container-x section-pad">
        <SectionHeading
          eyebrow="Upcoming Events"
          title="The Nights You've Been Waiting For."
          sub="Two celebrations. Endless possibilities. Unforgettable memories."
          tone="light"
        />

        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-2 lg:gap-10">
          {events.map((event, i) => (
            <Reveal key={event.id} delay={i * 140}>
              <EventCard event={event} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <p className="mx-auto mt-10 max-w-2xl text-center text-xs leading-relaxed text-charcoal/55">
            Every event happens in Jaipur, Rajasthan, from 6:00 PM to 4:00 AM. The exact venue
            location, ticket pricing and availability are shared personally on WhatsApp when you
            book — just tap any button and ask.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
