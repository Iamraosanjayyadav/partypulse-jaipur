import { MessageCircle } from 'lucide-react';
import { waLink, generalEnquiryMessage } from '../utils/whatsapp';

/**
 * Fixed bottom booking CTA — mobile only.
 * Sits above content and respects safe-area insets on iPhones.
 */
export default function StickyBookCta({ hidden = false }: { hidden?: boolean }) {
  if (hidden) return null;
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 lg:hidden"
      style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/70 to-transparent" />
      <div className="container-x relative px-5">
        <a
          href={waLink(generalEnquiryMessage())}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-crimson btn-lg w-full"
          aria-label="Book your passes on WhatsApp"
        >
          <MessageCircle size={18} strokeWidth={2} aria-hidden="true" />
          Book Your Passes ❤️‍🔥
        </a>
      </div>
    </div>
  );
}
