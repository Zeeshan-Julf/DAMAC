import React from 'react';
import {CalendarCheck, ReceiptText} from 'lucide-react';

interface StickyNavProps {
  headerRef: React.RefObject<HTMLElement | null>;
  onBookViewingClick: () => void;
  onViewChargesClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export function StickyNav({
  headerRef,
  onBookViewingClick,
  onViewChargesClick,
}: StickyNavProps) {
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
        aria-label="Book a viewing or view rental charges"
      >
        <button
          type="button"
          id="book-viewing"
          onClick={onBookViewingClick}
          aria-haspopup="dialog"
          aria-controls="booking-dialog"
          className="font-display flex-1 min-w-0 min-h-[44px] inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2 rounded-lg bg-[#073763] text-white font-semibold text-[14px] sm:text-[15px] leading-tight whitespace-nowrap cursor-pointer border-0 transition-[filter,transform] duration-150 hover:brightness-110 active:scale-[0.99] focus:outline-none focus-visible:outline-[3px] focus-visible:outline-[#ffb000] focus-visible:outline-offset-2"
        >
          <CalendarCheck className="w-[18px] h-[18px] sm:w-5 sm:h-5 shrink-0" aria-hidden="true" />
          <span>Book a Viewing</span>
        </button>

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
