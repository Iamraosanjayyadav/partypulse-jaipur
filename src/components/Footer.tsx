import { Link } from 'react-router-dom';
import { Instagram, MessageCircle } from 'lucide-react';
import Logo, { LogoMark } from './Logo';
import { siteConfig } from '../config/siteConfig';
import { policies } from '../config/policies';
import { waLink, generalEnquiryMessage } from '../utils/whatsapp';

const quickNav = [
  { label: 'Home', to: '/' },
  { label: 'Events', to: '/#events' },
  { label: 'Experiences', to: '/#experience' },
  { label: 'Gallery', to: '/#gallery' },
  { label: 'FAQs', to: '/#faq' },
  { label: 'Contact', to: '/#contact' },
];

export default function Footer() {
  return (
    <footer className="border-t border-champagne/10 bg-charcoal pb-32 pt-16 lg:pb-10">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-5">
            <Logo />
            <p className="mt-5 max-w-sm font-serif text-lg italic text-champagne/90">
              {siteConfig.brand.tagline}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ivory/55">
              Luxury nightlife, romantic experiences and premium party bookings in Jaipur,
              Rajasthan.
            </p>
            <p className="mt-6 text-[11px] font-bold uppercase tracking-widest2 text-crimson-bright/80">
              🥀 {siteConfig.brand.tagline}
            </p>
            <p className="mt-1 text-[11px] font-bold uppercase tracking-widest2 text-champagne/70">
              ❤️‍🔥 {siteConfig.brand.signature}
            </p>
          </div>

          {/* Quick navigation */}
          <nav className="lg:col-span-2" aria-label="Footer">
            <h3 className="text-xs font-bold uppercase tracking-widest2 text-champagne">
              Explore
            </h3>
            <ul className="mt-5 space-y-3">
              {quickNav.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-sm font-medium text-ivory/70 transition-colors hover:text-champagne"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-widest2 text-champagne">Contact</h3>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={waLink(generalEnquiryMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-ivory/70 transition-colors hover:text-champagne"
                >
                  <MessageCircle size={15} aria-hidden="true" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={waLink(generalEnquiryMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-ivory transition-colors hover:text-champagne"
                >
                  {siteConfig.contact.whatsappDisplay}
                </a>
              </li>
            </ul>

            <h3 className="mt-8 text-xs font-bold uppercase tracking-widest2 text-champagne">
              Social
            </h3>
            <ul className="mt-5 space-y-3">
              <li>
                {siteConfig.social.instagramUrl ? (
                  <a
                    href={siteConfig.social.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-ivory/70 transition-colors hover:text-champagne"
                  >
                    <Instagram size={15} aria-hidden="true" />
                    Instagram
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-ivory/40">
                    <Instagram size={15} aria-hidden="true" />
                    Instagram
                  </span>
                )}
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-widest2 text-champagne">Legal</h3>
            <ul className="mt-5 space-y-3">
              {policies.map((p) => (
                <li key={p.slug}>
                  <Link
                    to={`/policies/${p.slug}`}
                    className="text-sm font-medium text-ivory/70 transition-colors hover:text-champagne"
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex items-center gap-3 rounded-2xl border border-ivory/10 bg-wine/40 p-4">
              <LogoMark className="h-8 w-8 shrink-0" />
              <p className="text-xs leading-relaxed text-ivory/60">
                Entry at every experience is subject to the organiser&rsquo;s and venue&rsquo;s
                rules. All guests must follow the entry requirements confirmed at booking.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-ivory/10 pt-7 sm:flex-row">
          <p className="text-xs text-ivory/45">
            © {new Date().getFullYear()} {siteConfig.brand.name}. All rights reserved.
          </p>
          <p className="text-xs uppercase tracking-widest2 text-ivory/45">
            Jaipur, Rajasthan, India
          </p>
        </div>
      </div>
    </footer>
  );
}
