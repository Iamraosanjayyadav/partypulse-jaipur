import Reveal from '../components/Reveal';
import whyBg from '../assets/img/why-bg.jpg';

const pillars = ['Luxury', 'Romance', 'Fashion', 'Music', 'Exclusivity', 'Culture'];

export default function Why() {
  return (
    <section id="about" className="grain relative scroll-mt-20 overflow-hidden">
      <img
        src={whyBg}
        alt="Stylish adult friends socialising at an exclusive lounge party in warm burgundy and champagne light"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-charcoal/85" />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-transparent to-charcoal" />

      <div className="container-x section-pad relative z-10">
        <div className="max-w-3xl">
          <Reveal>
            <p className="eyebrow text-champagne">Why Partypulse Jaipur</p>
            <h2 className="display-lg mt-4 text-balance text-ivory">
              Not Just Another Night.{' '}
              <span className="text-champagne">A Different Kind of Experience.</span>
            </h2>
          </Reveal>

          <Reveal delay={140}>
            <div className="mt-7 space-y-5 text-base leading-relaxed text-ivory/75 sm:text-lg">
              <p>
                PARTYPULSE JAIPUR is about celebrating life after dark. It is a feeling that begins
                the moment the lights drop low, the room fills with anticipation and the first
                track sets the tone for everything that follows.
              </p>
              <p>
                A place for unforgettable music, beautiful moments, meaningful connections and
                extraordinary celebrations. Every detail — the styling, the sound, the atmosphere —
                is designed so the night feels worth dressing up for.
              </p>
              <p>
                From special festive nights to exciting social experiences, discover a new way to
                experience Jaipur&rsquo;s nightlife — cinematic, romantic and entirely your own.
              </p>
            </div>
          </Reveal>

          <Reveal delay={240}>
            <ul className="mt-9 flex flex-wrap gap-2.5" aria-label="Brand pillars">
              {pillars.map((p) => (
                <li
                  key={p}
                  className="rounded-full border border-champagne/30 bg-champagne/10 px-5 py-2 text-[11px] font-bold uppercase tracking-widest2 text-champagne"
                >
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
