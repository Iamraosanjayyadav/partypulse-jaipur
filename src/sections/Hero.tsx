import { Link } from 'react-router-dom';
import { MapPin, ChevronDown } from 'lucide-react';
import Reveal from '../components/Reveal';
import { siteConfig } from '../config/siteConfig';
import { waLink, generalEnquiryMessage } from '../utils/whatsapp';
import heroImg from '../assets/img/hero.jpg';

export default function Hero() {
  return (
    <section className="grain relative flex min-h-[100svh] items-end overflow-hidden">
      {/* Backdrop */}
      <img
        src={heroImg}
        alt="Cinematic luxury nightclub in deep crimson light with elegant guests dancing under sophisticated beams"
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/55 to-charcoal/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-wine/60 via-transparent to-transparent" />

      {/* Content */}
      <div className="container-x relative z-10 pb-24 pt-32 sm:pb-28 lg:pb-32">
        <Reveal>
          <p className="eyebrow text-champagne">{siteConfig.brand.heroLabel}</p>
        </Reveal>

        <Reveal delay={120}>
          <h1 className="display-xl mt-5 text-balance text-ivory">
            Your Night.
            <br />
            Your People.
            <br />
            <span className="shimmer">Your Moment.</span>
          </h1>
        </Reveal>

        <Reveal delay={240}>
          <p className="mt-6 max-w-xl font-serif text-lg italic leading-relaxed text-ivory/85 sm:text-xl">
            Where music meets magic, connections turn into memories and every night has a story.
          </p>
        </Reveal>

        <Reveal delay={360}>
          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <Link to="/#events" className="btn btn-champagne btn-lg w-full sm:w-auto">
              Explore Upcoming Parties
            </Link>
            <a
              href={waLink(generalEnquiryMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-crimson btn-lg w-full sm:w-auto"
            >
              Book Your Passes
            </a>
          </div>
        </Reveal>

        <Reveal delay={460}>
          <p className="mt-9 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest2 text-ivory/60 sm:text-xs">
            <MapPin size={14} className="text-crimson-bright" aria-hidden="true" />
            Jaipur, Rajasthan.
          </p>
        </Reveal>
      </div>

      {/* Scroll cue */}
      <div
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
        aria-hidden="true"
      >
        <span className="h-10 w-px overflow-hidden bg-ivory/20">
          <span className="scroll-cue block h-full w-full bg-champagne" />
        </span>
        <ChevronDown size={14} className="text-ivory/40" />
      </div>
    </section>
  );
}
