import { HeartHandshake, Sparkles, ShieldCheck } from 'lucide-react';
import Reveal from '../components/Reveal';
import experienceImg from '../assets/img/experience.jpg';

export default function Experience() {
  return (
    <section id="experience" className="grain relative scroll-mt-20 overflow-hidden bg-wine">
      <div className="absolute inset-0 bg-gradient-to-br from-oxblood/80 via-wine to-charcoal/60" />
      <div className="container-x section-pad relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Copy */}
          <div>
            <Reveal>
              <p className="eyebrow text-blush">The Romantic Nightlife Experience</p>
              <h2 className="display-lg mt-4 text-balance text-ivory">
                Where Connections Come Alive.
              </h2>
              <p className="mt-5 font-serif text-xl italic leading-relaxed text-champagne sm:text-2xl">
                Good music. Beautiful people. Unforgettable chemistry.
              </p>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ivory/75">
                Some nights are made for celebrating with your favourite person by your side and
                your closest people around you. At a PARTYPULSE evening, the music pulls everyone
                to the same heartbeat — couples lost in their own moment, friends toasting to
                nothing in particular, and a room that feels effortlessly alive.
              </p>
            </Reveal>

            <Reveal delay={150}>
              <ul className="mt-8 space-y-4">
                <li className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-crimson/25 text-champagne ring-1 ring-crimson/50">
                    <Sparkles size={16} aria-hidden="true" />
                  </span>
                  <p className="text-[15px] leading-relaxed text-ivory/80">
                    <span className="font-bold text-ivory">Seductive, but tasteful.</span> An
                    atmosphere that is glamorous and grown-up — styled with intention, never
                    vulgar.
                  </p>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-crimson/25 text-champagne ring-1 ring-crimson/50">
                    <HeartHandshake size={16} aria-hidden="true" />
                  </span>
                  <p className="text-[15px] leading-relaxed text-ivory/80">
                    <span className="font-bold text-ivory">Romantic, but sophisticated.</span>{' '}
                    Created for couples and friends to celebrate together in a beautiful setting.
                  </p>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-crimson/25 text-champagne ring-1 ring-crimson/50">
                    <ShieldCheck size={16} aria-hidden="true" />
                  </span>
                  <p className="text-[15px] leading-relaxed text-ivory/80">
                    <span className="font-bold text-ivory">Welcoming, always respectful.</span>{' '}
                    Everyone is here to celebrate, socialise and enjoy the night — with comfort and
                    consent front and centre.
                  </p>
                </li>
              </ul>
            </Reveal>
          </div>

          {/* Image */}
          <Reveal delay={120} className="relative">
            <div className="absolute -inset-3 rounded-[2rem] border border-champagne/20" aria-hidden="true" />
            <img
              src={experienceImg}
              alt="Elegant couple dancing close together at a luxury party bathed in warm crimson light"
              loading="lazy"
              className="relative aspect-[4/3] w-full rounded-[1.7rem] object-cover shadow-card lg:aspect-[5/4]"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
