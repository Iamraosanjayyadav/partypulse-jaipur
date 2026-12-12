import { useState } from 'react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import Lightbox, { type GalleryImage } from '../components/Lightbox';

import g1 from '../assets/img/gallery-01.jpg';
import g2 from '../assets/img/gallery-02.jpg';
import g3 from '../assets/img/gallery-03.jpg';
import g4 from '../assets/img/gallery-04.jpg';
import g5 from '../assets/img/gallery-05.jpg';
import g6 from '../assets/img/gallery-06.jpg';
import g7 from '../assets/img/gallery-07.jpg';
import g8 from '../assets/img/gallery-08.jpg';

const images: GalleryImage[] = [
  {
    src: g1,
    alt: 'Confident fashionable woman dancing at an upscale nightclub under crimson stage lights',
  },
  { src: g2, alt: 'DJ performing at an elegant nightclub booth in dramatic crimson and champagne lighting' },
  { src: g3, alt: 'Couples dressed in stylish evening fashion enjoying a luxurious nightclub party together' },
  { src: g4, alt: 'Group of stylish friends raising champagne glasses in a toast at an exclusive club lounge' },
  { src: g5, alt: 'Premium nightclub dance floor with sophisticated crimson and burgundy lighting design' },
  { src: g6, alt: 'Close-up of elegant champagne glasses at a celebration with crimson bokeh lights' },
  { src: g7, alt: 'Energetic party crowd with hands raised during a peak music moment in dramatic red light' },
  { src: g8, alt: 'Fashion editorial portrait of a stylish couple at an exclusive rooftop lounge at night' },
];

export default function Gallery() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="gallery" className="grain scroll-mt-20 bg-charcoal">
      <div className="container-x section-pad relative z-10">
        <SectionHeading
          eyebrow="Gallery"
          title="Feel the Energy. See the Moments."
          sub="Cinematic campaign imagery that captures the atmosphere of a PARTYPULSE night — styled, moody and unmistakably alive."
        />

        <Reveal delay={120}>
          <div className="mt-12 columns-2 gap-3.5 sm:gap-4 lg:mt-16 lg:columns-4 [&>figure]:mb-3.5 sm:[&>figure]:mb-4">
            {images.map((img, i) => (
              <figure
                key={img.src}
                className={`group relative cursor-zoom-in overflow-hidden rounded-2xl ${
                  i % 3 === 0 ? 'aspect-[3/4]' : i % 3 === 1 ? 'aspect-square' : 'aspect-[4/5]'
                }`}
                onClick={() => setOpenIndex(i)}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <figcaption className="absolute bottom-3 left-4 right-4 translate-y-2 text-[10px] font-bold uppercase tracking-widest2 text-champagne opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  View
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>

        <Reveal delay={160}>
          <p className="mt-8 text-center text-xs leading-relaxed text-ivory/45">
            Curated brand campaign visuals. We never present staged or generated imagery as
            verified photographs of previous real events — licensed and consented photography only.
          </p>
        </Reveal>
      </div>

      {openIndex !== null ? (
        <Lightbox
          images={images}
          index={openIndex}
          onClose={() => setOpenIndex(null)}
          onNavigate={setOpenIndex}
        />
      ) : null}
    </section>
  );
}
