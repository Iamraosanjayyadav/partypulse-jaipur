import { Phone, ShieldCheck } from 'lucide-react';
import Reveal from '../components/Reveal';
import { siteConfig } from '../config/siteConfig';
import { waLink, generalEnquiryMessage } from '../utils/whatsapp';
import ctaBg from '../assets/img/cta-bg.jpg';

export default function FinalCta() {
  return (
    <section id="contact" className="grain relative scroll-mt-20 overflow-hidden">
      <img
        src={ctaBg}
        alt="Luxury nightclub dance floor bathed in deep crimson light with elegant guests celebrating"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-oxblood/70 to-wine" />
      <div className="absolute inset-0 bg-crimson/25 mix-blend-multiply" />

      <div className="container-x relative z-10 flex min-h-[80svh] flex-col items-center justify-center py-24 text-center">
        <Reveal>
          <p className="eyebrow justify-center text-champagne">Tap to connect on WhatsApp</p>
        </Reveal>

        <Reveal delay={120}>
          <h2 className="display-xl mt-5 text-balance text-ivory">Your Night Is Waiting.</h2>
        </Reveal>

        <Reveal delay={220}>
          <p className="mx-auto mt-5 max-w-xl font-serif text-lg italic leading-relaxed text-ivory/85 sm:text-xl">
            Make your plans. Bring your favourite people. Create memories worth keeping.
          </p>
        </Reveal>

        <Reveal delay={320}>
          <a
            href={waLink(generalEnquiryMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-champagne btn-lg mt-10 min-h-[60px] px-10 text-base shadow-glow"
          >
            Book Your Passes ❤️‍🔥
          </a>
        </Reveal>

        <Reveal delay={400}>
          <a
            href={waLink(generalEnquiryMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest2 text-ivory/70 transition-colors hover:text-champagne"
          >
            <Phone size={15} aria-hidden="true" />
            {siteConfig.contact.whatsappDisplay}
          </a>
        </Reveal>

        <Reveal delay={480}>
          <p className="mt-10 inline-flex max-w-md items-start gap-2 text-xs leading-relaxed text-ivory/55">
            <ShieldCheck size={15} className="mt-0.5 shrink-0 text-champagne" aria-hidden="true" />
            Your enquiry opens a WhatsApp chat you control. A booking is confirmed only after the
            organiser verifies your payment — no automatic messages, ever.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
