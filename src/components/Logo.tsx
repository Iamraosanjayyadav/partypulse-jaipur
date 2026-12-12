/**
 * PARTYPULSE JAIPUR — brand logo (inline SVG, crisp at any size).
 */
export function LogoMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="14" fill="#8F001F" />
      <path
        d="M32 12c7.5 7.5 11.5 13.2 11.5 20.5a11.5 11.5 0 1 1-23 0C20.5 25.2 24.5 19.5 32 12z"
        fill="#FFF5ED"
      />
      <path
        d="M32 24c3.8 4.4 5.8 7.6 5.8 11.2a5.8 5.8 0 1 1-11.6 0c0-3.6 2-6.8 5.8-11.2z"
        fill="#E7C8AA"
      />
    </svg>
  );
}

export default function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark className="h-9 w-9 shrink-0 sm:h-10 sm:w-10" />
      <span className="leading-none">
        <span
          className={`block font-display text-[19px] tracking-[0.16em] sm:text-[21px] ${
            dark ? 'text-charcoal' : 'text-ivory'
          }`}
        >
          PARTYPULSE
        </span>
        <span className="mt-0.5 block font-sans text-[9px] font-bold tracking-[0.52em] text-champagne sm:text-[10px]">
          JAIPUR
        </span>
      </span>
    </span>
  );
}
