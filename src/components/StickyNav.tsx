import React from 'react';
import {ReceiptText} from 'lucide-react';
import {WHATSAPP_URL} from '../data/brochurePages';

interface StickyNavProps {
  headerRef: React.RefObject<HTMLElement | null>;
  onWhatsAppClick: () => void;
  onViewChargesClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export function StickyNav({
  headerRef,
  onWhatsAppClick,
  onViewChargesClick,
}: StickyNavProps) {
  const isInIframe =
    typeof window !== 'undefined' && window.self !== window.top;

  return (
    <header
      ref={headerRef}
      id="sticky-bar"
      className="sticky top-0 z-20 bg-white border-b border-[#e6e6e6]"
      style={{
        paddingTop: 'max(8px, env(safe-area-inset-top))',
        paddingBottom: '8px',
        paddingLeft: 'max(10px, env(safe-area-inset-left))',
        paddingRight: 'max(10px, env(safe-area-inset-right))',
      }}
    >
      <nav
        className="mx-auto flex max-w-[640px] items-center gap-2"
        aria-label="WhatsApp enquiry or view rental charges"
      >
        <a
          id="whatsapp-now"
          href={WHATSAPP_URL}
          target={isInIframe ? '_blank' : undefined}
          rel={isInIframe ? 'noopener noreferrer' : undefined}
          onClick={onWhatsAppClick}
          className="font-display flex-1 min-w-0 min-h-[44px] inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2 rounded-lg bg-[#073763] text-white font-semibold text-[14px] sm:text-[15px] leading-tight whitespace-nowrap no-underline transition-[filter,transform] duration-150 hover:brightness-110 active:scale-[0.99] focus:outline-none focus-visible:outline-[3px] focus-visible:outline-[#ffb000] focus-visible:outline-offset-2"
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
            fill="currentColor"
            className="w-[18px] h-[18px] sm:w-5 sm:h-5 shrink-0"
          >
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.02c-.24.68-1.42 1.3-1.96 1.38-.5.07-1.13.1-1.83-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.14-.2-1.18-1.57-1.18-2.99 0-1.43.75-2.13 1.01-2.42.27-.29.58-.36.78-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .9 2.15.07.14.12.31.02.5-.1.2-.15.32-.29.49-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.74 1.23 1.6 1.99 1.1.98 2.02 1.29 2.31 1.43.29.14.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.14.27.1 1.7.8 1.99.95.29.14.48.22.55.34.07.12.07.7-.17 1.38z" />
          </svg>
          <span>WhatsApp Now</span>
        </a>

        <a
          id="view-charges"
          href="#cost-breakdown"
          onClick={onViewChargesClick}
          className="font-display flex-1 min-w-0 min-h-[44px] inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2 rounded-lg bg-[#E0B228] text-[#072442] font-semibold text-[14px] sm:text-[15px] leading-tight whitespace-nowrap no-underline transition-[filter,transform] duration-150 hover:brightness-95 active:scale-[0.99] focus:outline-none focus-visible:outline-[3px] focus-visible:outline-[#073763] focus-visible:outline-offset-2"
        >
          <ReceiptText className="w-[18px] h-[18px] sm:w-5 sm:h-5 shrink-0" aria-hidden="true" />
          <span>View Charges</span>
        </a>
      </nav>
    </header>
  );
}
