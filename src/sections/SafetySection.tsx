import {
  HeartHandshake,
  ShieldCheck,
  Users,
  BadgeCheck,
  LifeBuoy,
  Wine,
  CalendarCheck,
} from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';

const points = [
  {
    icon: HeartHandshake,
    title: 'Respectful behaviour',
    copy: 'A party is only as good as the energy in the room. Respect is part of the dress code.',
  },
  {
    icon: ShieldCheck,
    title: 'Consent & boundaries',
    copy: 'Personal boundaries are absolute. Consent is non-negotiable, on and off the dance floor.',
  },
  {
    icon: Users,
    title: 'Respect for all guests',
    copy: 'Everyone is here to celebrate. Every guest is treated with the same courtesy.',
  },
  {
    icon: BadgeCheck,
    title: 'Venue entry requirements',
    copy: 'Entry follows the venue\u2019s security and entry rules, confirmed by the organiser at booking.',
  },
  {
    icon: LifeBuoy,
    title: 'Emergency assistance',
    copy: 'The on-ground team is reachable throughout the event for any assistance a guest needs.',
  },
  {
    icon: Wine,
    title: 'Responsible celebrations',
    copy: 'Celebrate hard, celebrate smart. Guests are expected to party responsibly.',
  },
  {
    icon: CalendarCheck,
    title: 'Verified age restrictions',
    copy: 'Age eligibility depends on the event and venue — it is always confirmed by the organiser, never assumed.',
  },
];

export default function SafetySection() {
  return (
    <section id="safety" className="scroll-mt-20 bg-[#F8EAE3]">
      <div className="container-x section-pad">
        <SectionHeading
          eyebrow="Event Safety & Responsible Nightlife"
          title="Celebrate With Care."
          sub="Beautiful nights are built on feeling safe. These are the standards every PARTYPULSE experience is expected to hold."
          tone="light"
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {points.map((p, i) => (
            <Reveal key={p.title} delay={(i % 4) * 100}>
              <div className="card-raise h-full rounded-3xl border border-charcoal/8 bg-white p-6 shadow-[0_10px_40px_-24px_rgba(38,10,20,0.25)]">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-oxblood text-champagne">
                  <p.icon size={20} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-xl tracking-wide text-charcoal">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/65">{p.copy}</p>
              </div>
            </Reveal>
          ))}

          {/* Note card */}
          <Reveal delay={300}>
            <div className="h-full rounded-3xl bg-crimson p-6 text-ivory shadow-glow">
              <h3 className="font-display text-xl tracking-wide">The one rule above all</h3>
              <p className="mt-2 text-sm leading-relaxed text-ivory/85">
                All guests must follow the event organiser&rsquo;s entry rules for the specific
                event and venue. Requirements are shared clearly on WhatsApp before you book.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
