import { Navigate, Link, useParams } from 'react-router-dom';
import { ArrowLeft, FileText } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Reveal from '../components/Reveal';
import { getPolicyBySlug, policies } from '../config/policies';
import { siteConfig } from '../config/siteConfig';

export default function PolicyPage() {
  const { slug } = useParams();
  const policy = getPolicyBySlug(slug);

  if (!policy) {
    return <Navigate to="/" replace />;
  }

  return (
    <>
      <Navbar />

      <main className="bg-ivory text-charcoal">
        <section className="container-x pb-20 pt-32 sm:pt-36">
          <Reveal>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-charcoal/60 transition-colors hover:text-crimson"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              Back to Home
            </Link>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-8 max-w-3xl">
              <p className="eyebrow text-crimson">
                <FileText size={13} aria-hidden="true" />
                {siteConfig.brand.name} · Legal
              </p>
              <h1 className="display-lg mt-4 text-balance text-charcoal">{policy.title}</h1>
              <p className="mt-3 text-xs font-bold uppercase tracking-widest2 text-charcoal/50">
                Last updated: {policy.updated}
              </p>
              <p className="mt-6 text-lg leading-relaxed text-charcoal/75">{policy.intro}</p>
            </div>
          </Reveal>

          <div className="mt-12 max-w-3xl space-y-8">
            {policy.sections.map((section, i) => (
              <Reveal key={section.heading} delay={i * 60}>
                <div className="rounded-3xl border border-charcoal/10 bg-white p-7 shadow-[0_10px_40px_-24px_rgba(38,10,20,0.25)] sm:p-9">
                  <h2 className="font-display text-2xl tracking-wide text-oxblood">
                    {section.heading}
                  </h2>

                  {section.paragraphs?.map((p) => (
                    <p key={p} className="mt-4 text-[15px] leading-relaxed text-charcoal/75">
                      {p}
                    </p>
                  ))}

                  {section.bullets ? (
                    <ul className="mt-4 space-y-2.5">
                      {section.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-3 text-[15px] text-charcoal/75">
                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson" />
                          <span className="leading-relaxed">{b}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <div className="mt-12 max-w-3xl rounded-3xl bg-charcoal p-7 text-ivory sm:p-9">
              <h2 className="font-display text-2xl tracking-wide">Other policies</h2>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {policies
                  .filter((p) => p.slug !== policy.slug)
                  .map((p) => (
                    <Link
                      key={p.slug}
                      to={`/policies/${p.slug}`}
                      className="rounded-full border border-ivory/20 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-ivory/80 transition-colors hover:border-champagne hover:text-champagne"
                    >
                      {p.title}
                    </Link>
                  ))}
              </div>
              <p className="mt-6 text-sm leading-relaxed text-ivory/60">
                Questions about anything on this page? Message the organiser on WhatsApp at{' '}
                {siteConfig.contact.whatsappDisplay}.
              </p>
            </div>
          </Reveal>
        </section>
      </main>

      <Footer />
    </>
  );
}
