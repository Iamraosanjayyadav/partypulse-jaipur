import { Music2, Sparkles, Heart, Crown, Users, PartyPopper } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';

/**
 * Design categories for the brand experience.
 * NOTE (owner): these are experience pillars, not guaranteed event facilities.
 * Only publish features that are actually available at a specific event —
 * each item can be removed or edited freely.
 */
const features = [
  {
    icon: Music2,
    num: '01',
    title: 'Electrifying Music',
    copy: 'Discover unforgettable music and an energetic party atmosphere.',
  },
  {
    icon: Sparkles,
    num: '02',
    title: 'Beautiful Ambience',
    copy: 'Enjoy thoughtfully designed lighting, interiors and immersive surroundings.',
  },
  {
    icon: Heart,
    num: '03',
    title: 'Couple Experiences',
    copy: 'Celebrate special moments and enjoy memorable nights together.',
  },
  {
    icon: Crown,
    num: '04',
    title: 'VIP Experiences',
    copy: 'Explore premium seating and exclusive categories where available.',
  },
  {
    icon: Users,
    num: '05',
    title: 'Social Connections',
    copy: 'Enjoy an atmosphere where friends can meet, connect and celebrate.',
  },
  {
    icon: PartyPopper,
    num: '06',
    title: 'Special Celebrations',
    copy: 'Create unforgettable moments with your favourite people.',
  },
];

export default function Features() {
  return (
    <section id="features" className="scroll-mt-20 bg-ivory">
      <div className="container-x section-pad">
        <SectionHeading
          eyebrow="The Experience"
          title="The Art of a Great Night."
          sub="Every detail is considered — the sound, the light, the room and the feeling it leaves you with."
          tone="light"
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.num} delay={(i % 3) * 110}>
              <div className="card-raise group h-full rounded-3xl border border-charcoal/8 bg-white p-7 shadow-[0_10px_40px_-24px_rgba(38,10,20,0.25)]">
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-crimson/10 text-crimson transition-colors duration-500 group-hover:bg-crimson group-hover:text-ivory">
                    <f.icon size={22} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span className="font-display text-4xl text-champagne transition-colors duration-500 group-hover:text-blush">
                    {f.num}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-2xl tracking-wide text-charcoal">
                  {f.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-charcoal/65">{f.copy}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={180}>
          <p className="mt-10 text-center text-xs leading-relaxed text-charcoal/50">
            These are experience pillars of the brand. Facilities available at each event are
            always confirmed by the organiser on WhatsApp.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
