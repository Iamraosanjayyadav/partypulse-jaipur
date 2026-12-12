import { Instagram as InstagramIcon } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { LogoMark } from '../components/Logo';
import { siteConfig } from '../config/siteConfig';
import { events } from '../config/eventsConfig';

export default function InstagramSection() {
  const { instagramUrl, instagramHandle } = siteConfig.social;
  const handle = instagramHandle ? `@${instagramHandle.replace('@', '')}` : '@partypulsejaipur';
  const profileUrl = instagramUrl ?? 'https://www.instagram.com/partypulsejaipur';

  return (
    <section id="instagram" className="scroll-mt-20 border-t border-ivory/5 bg-charcoal">
      <div className="container-x section-pad">
        <SectionHeading
          eyebrow="Instagram"
          title="Follow the Pulse. Join the Energy."
          sub="Event drops, behind-the-scenes and the first look at every new night — straight to your feed."
          align="center"
        />

        <Reveal delay={140}>
          <div className="mx-auto mt-12 flex max-w-xl flex-col items-center rounded-[2rem] border border-champagne/15 bg-gradient-to-b from-wine/60 to-charcoal p-8 text-center shadow-card sm:p-10 lg:mt-16">
            <LogoMark className="h-14 w-14" />
            <p className="mt-5 font-display text-3xl tracking-[0.08em] text-ivory">
              {siteConfig.brand.nameTop}
            </p>
            <p className="text-[11px] font-bold uppercase tracking-widest2 text-champagne">
              {siteConfig.brand.nameBottom}
            </p>

            <p className="mt-4 font-sans text-sm font-semibold text-ivory/70">{handle}</p>

            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-champagne btn-lg mt-7"
            >
              <InstagramIcon size={18} aria-hidden="true" />
              Follow Us
            </a>
          </div>
        </Reveal>

        {/* Teaser strip from event photography */}
        <Reveal delay={220}>
          <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
            {events.map((e) => (
              <figure key={e.id} className="group relative overflow-hidden rounded-2xl">
                <img
                  src={e.image}
                  alt={e.imageAlt}
                  loading="lazy"
                  className="img-zoom aspect-square w-full object-cover"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/85 to-transparent p-3 text-[9px] font-bold uppercase tracking-widest2 text-champagne">
                  {e.name}
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-ivory/40">
            Selected event visuals from our campaign shoots — follow{' '}
            <a
              href={siteConfig.social.instagramUrl ?? 'https://www.instagram.com/partypulsejaipur'}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-champagne underline-offset-4 hover:underline"
            >
              @{(siteConfig.social.instagramHandle ?? 'partypulsejaipur').replace('@', '')}
            </a>{' '}
            for reels, event drops and behind-the-scenes.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
