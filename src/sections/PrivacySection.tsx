import { Link } from 'react-router-dom';
import { Check, Camera, ShieldCheck, FileText } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { policies } from '../config/policies';

const privacyPoints = [
  'No mandatory user accounts.',
  'No login, registration or OTP.',
  'No unnecessary personal data collected.',
  'No forced email subscriptions.',
  'No unnecessary personal-information forms.',
  'No hidden tracking scripts.',
  'No automatic WhatsApp messages — you always press Send.',
  'No unnecessary data storage.',
];

const photographyPoints = [
  'Only licensed, owned or consented photographs are used.',
  'No identifiable guest is displayed without appropriate permission.',
  'Event photography and filming policies are clearly available.',
  'Guests who do not wish to appear in promotional content are respected.',
  'No facial recognition or identity tracking — ever.',
];

export default function PrivacySection() {
  return (
    <section id="privacy" className="scroll-mt-20 bg-ivory">
      <div className="container-x section-pad">
        <SectionHeading
          eyebrow="Privacy & Consent"
          title="Your Night. Your Comfort. Your Privacy."
          sub="Privacy is treated as a brand value here, not a legal afterthought. The booking process is a WhatsApp conversation that you start and control — nothing happens without your tap."
          tone="light"
        />

        <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-2 lg:gap-10">
          {/* Website privacy */}
          <Reveal>
            <div className="h-full rounded-3xl border border-charcoal/8 bg-white p-7 shadow-[0_10px_40px_-24px_rgba(38,10,20,0.25)] sm:p-9">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-crimson/10 text-crimson">
                  <ShieldCheck size={21} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <h3 className="font-display text-2xl tracking-wide text-charcoal">
                  On this website
                </h3>
              </div>
              <ul className="mt-6 space-y-3">
                {privacyPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-crimson text-ivory">
                      <Check size={12} strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span className="text-[15px] font-medium text-charcoal/75">{point}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 rounded-2xl bg-ivory px-5 py-4 text-sm leading-relaxed text-charcoal/65">
                When you choose to contact the organiser on WhatsApp, your phone number and your
                message are shared with the organiser to handle your enquiry — nothing more, and
                only because you sent it.
              </p>
            </div>
          </Reveal>

          {/* Photography privacy */}
          <Reveal delay={140}>
            <div className="h-full rounded-3xl bg-charcoal p-7 text-ivory shadow-card sm:p-9">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-crimson text-ivory">
                  <Camera size={21} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <h3 className="font-display text-2xl tracking-wide">Photography at events</h3>
              </div>
              <ul className="mt-6 space-y-3">
                {photographyPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-champagne text-charcoal">
                      <Check size={12} strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span className="text-[15px] font-medium text-ivory/80">{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-ivory/10 pt-6">
                <p className="text-[10px] font-bold uppercase tracking-widest2 text-champagne">
                  Read the policies
                </p>
                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {policies.map((p) => (
                    <Link
                      key={p.slug}
                      to={`/policies/${p.slug}`}
                      className="inline-flex items-center gap-2 rounded-full border border-ivory/20 px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-ivory/80 transition-colors hover:border-champagne hover:text-champagne"
                    >
                      <FileText size={13} aria-hidden="true" />
                      {p.title.replace('Policy', '').trim()}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
