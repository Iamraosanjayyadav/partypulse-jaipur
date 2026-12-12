import { useCallback, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export interface GalleryImage {
  src: string;
  alt: string;
}

interface LightboxProps {
  images: GalleryImage[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

/**
 * Fullscreen gallery viewer with keyboard support.
 */
export default function Lightbox({ images, index, onClose, onNavigate }: LightboxProps) {
  const prev = useCallback(() => onNavigate((index - 1 + images.length) % images.length), [
    index,
    images.length,
    onNavigate,
  ]);
  const next = useCallback(() => onNavigate((index + 1) % images.length), [index, images.length, onNavigate]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, prev, next]);

  const image = images[index];
  if (!image) return null;

  // Portal to <body> so the overlay escapes any ancestor stacking
  // context (e.g. .grain sections) and always paints above the navbar.
  return createPortal(
    <div
      className="fixed inset-0 z-[70] flex flex-col bg-charcoal/[0.97] backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Gallery image viewer"
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-5 py-4">
        <p className="text-xs font-bold uppercase tracking-widest2 text-champagne">
          {index + 1} / {images.length}
        </p>
        <button
          type="button"
          onClick={onClose}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 text-ivory transition-colors hover:border-champagne hover:text-champagne"
          aria-label="Close viewer"
        >
          <X size={20} strokeWidth={1.8} />
        </button>
      </div>

      {/* Image */}
      <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 pb-6">
        <img
          src={image.src}
          alt={image.alt}
          className="max-h-full max-w-full rounded-xl object-contain shadow-glow"
        />
        {images.length > 1 ? (
          <>
            <button
              type="button"
              onClick={prev}
              className="absolute left-2 flex h-12 w-12 items-center justify-center rounded-full border border-ivory/25 bg-charcoal/60 text-ivory transition-colors hover:border-champagne hover:text-champagne sm:left-6"
              aria-label="Previous image"
            >
              <ChevronLeft size={22} strokeWidth={1.8} />
            </button>
            <button
              type="button"
              onClick={next}
              className="absolute right-2 flex h-12 w-12 items-center justify-center rounded-full border border-ivory/25 bg-charcoal/60 text-ivory transition-colors hover:border-champagne hover:text-champagne sm:right-6"
              aria-label="Next image"
            >
              <ChevronRight size={22} strokeWidth={1.8} />
            </button>
          </>
        ) : null}
      </div>
    </div>,
    document.body,
  );
}
