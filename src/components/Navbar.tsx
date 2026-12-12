import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle } from 'lucide-react';
import Logo from './Logo';
import { siteConfig } from '../config/siteConfig';
import { waLink, generalEnquiryMessage } from '../utils/whatsapp';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the menu whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [location]);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const navItems = siteConfig.nav;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || open
            ? 'border-b border-champagne/10 bg-charcoal/90 backdrop-blur-md'
            : 'border-b border-transparent bg-gradient-to-b from-charcoal/80 via-charcoal/30 to-transparent'
        }`}
      >
        <nav className="container-x flex h-[68px] items-center justify-between sm:h-[76px]" aria-label="Main">
          <Link to="/" className="shrink-0" aria-label="PARTYPULSE JAIPUR — home">
            <Logo />
          </Link>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="text-[13px] font-semibold uppercase tracking-[0.18em] text-ivory/80 transition-colors hover:text-champagne"
              >
                {item.label}
              </Link>
            ))}
            <Link to="/#events" className="btn btn-crimson btn-sm ml-2">
              Book Tickets
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/20 text-ivory transition-colors hover:border-champagne hover:text-champagne lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} strokeWidth={1.8} /> : <Menu size={20} strokeWidth={1.8} />}
          </button>
        </nav>
      </header>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-[46] flex flex-col bg-charcoal/[0.985] backdrop-blur-sm transition-all duration-300 lg:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!open}
      >
        <div className="container-x flex flex-1 flex-col justify-center gap-2 pb-28 pt-20">
          {navItems.map((item, i) => (
            <Link
              key={item.label}
              to={item.to}
              tabIndex={open ? 0 : -1}
              className="group flex items-baseline gap-4 border-b border-ivory/8 py-4"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              <span className="font-sans text-[11px] font-bold tracking-widest2 text-crimson-bright">
                0{i + 1}
              </span>
              <span className="font-display text-4xl text-ivory transition-colors group-hover:text-champagne sm:text-5xl">
                {item.label}
              </span>
            </Link>
          ))}

          <a
            href={waLink(generalEnquiryMessage())}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={open ? 0 : -1}
            className="btn btn-crimson btn-lg mt-8 w-full"
          >
            <MessageCircle size={18} strokeWidth={2} aria-hidden="true" />
            Book Your Passes
          </a>

          <p className="mt-6 text-center text-xs uppercase tracking-widest2 text-ivory/40">
            {siteConfig.contact.whatsappDisplay}
          </p>
        </div>
      </div>
    </>
  );
}
