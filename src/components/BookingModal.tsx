import {useEffect, useRef, useState} from 'react';
import {Check, ClipboardCheck, X} from 'lucide-react';
import {WHATSAPP_VIEWING_URL} from '../data/brochurePages';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmViewing: () => void;
  onReviewCharges: () => void;
}

export function BookingModal({
  isOpen,
  onClose,
  onConfirmViewing,
  onReviewCharges,
}: BookingModalProps) {
  const [showDeclined, setShowDeclined] = useState(false);
  const confirmRef = useRef<HTMLAnchorElement>(null);
  const declinedRef = useRef<HTMLParagraphElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const isInIframe =
    typeof window !== 'undefined' && window.self !== window.top;

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      setShowDeclined(false);
      document.documentElement.style.overflow = 'hidden';
      requestAnimationFrame(() => {
        confirmRef.current?.focus();
      });
    } else {
      document.documentElement.style.overflow = '';
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    }

    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id="booking-dialog"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0f172a]/60"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative w-full max-w-[390px] max-h-[calc(100vh-32px)] overflow-y-auto rounded-2xl bg-white text-[#1e293b] shadow-[0_20px_50px_rgba(15,23,42,0.3)] p-5 pt-7 text-center">
        <button
          type="button"
          id="booking-close"
          onClick={onClose}
          aria-label="Close and return to the brochure"
          className="absolute top-1.5 right-1.5 w-11 h-11 flex items-center justify-center rounded-full border-0 bg-transparent text-[#64748b] cursor-pointer transition-colors hover:bg-[#f1f5f9] hover:text-[#1e293b] focus:outline-none focus-visible:outline-[3px] focus-visible:outline-[#ffb000] focus-visible:outline-offset-2"
        >
          <X className="w-[22px] h-[22px]" aria-hidden="true" />
        </button>

        {!showDeclined ? (
          <div id="booking-confirm">
            <div
              className="w-[58px] h-[58px] mx-auto mb-3 flex items-center justify-center rounded-full bg-[#e8f0f8] text-[#073763]"
              aria-hidden="true"
            >
              <ClipboardCheck className="w-[30px] h-[30px]" />
            </div>

            <h2
              id="booking-title"
              className="font-display m-0 mb-2.5 text-[20px] leading-[1.25] font-bold text-[#073763]"
            >
              Before Booking a Viewing
            </h2>

            <p className="m-0 mb-5 text-[15px] leading-[1.55] text-[#334155]">
              Please review and acknowledge the rental charges shown in the Cost Breakdown
              — including the AED 180,000 yearly rent, refundable deposits, and agency
              commission — before proceeding to arrange your viewing on WhatsApp.
            </p>

            <a
              ref={confirmRef}
              id="confirm-yes"
              href={WHATSAPP_VIEWING_URL}
              target={isInIframe ? '_blank' : undefined}
              rel={isInIframe ? 'noopener noreferrer' : undefined}
              onClick={onConfirmViewing}
              className="font-display flex items-center justify-center gap-2 w-full min-h-[52px] px-4 py-3 rounded-[10px] bg-[#16a34a] text-white no-underline font-bold text-[17px] leading-[1.2] transition-colors hover:bg-[#15803d] focus:outline-none focus-visible:outline-[3px] focus-visible:outline-[#ffb000] focus-visible:outline-offset-2"
            >
              <Check className="w-[22px] h-[22px] shrink-0" strokeWidth={2.75} aria-hidden="true" />
              <span>I Confirm</span>
            </a>

            <div className="mt-2.5 flex flex-col items-center">
              <button
                type="button"
                id="confirm-review-charges"
                onClick={onReviewCharges}
                className="inline-block px-2 py-2 min-h-[44px] border-0 bg-transparent text-[#073763] text-[14px] font-medium underline underline-offset-2 cursor-pointer hover:text-[#042342] focus:outline-none focus-visible:outline-[3px] focus-visible:outline-[#ffb000] focus-visible:outline-offset-2"
              >
                Review Cost Breakdown first
              </button>

              <button
                type="button"
                id="confirm-no"
                onClick={() => {
                  setShowDeclined(true);
                  requestAnimationFrame(() => {
                    declinedRef.current?.focus();
                  });
                }}
                className="inline-block px-2 py-1.5 min-h-[40px] border-0 bg-transparent text-[#475569] text-[14px] underline underline-offset-2 cursor-pointer hover:text-[#1e293b] focus:outline-none focus-visible:outline-[3px] focus-visible:outline-[#ffb000] focus-visible:outline-offset-2"
              >
                No, this property isn&apos;t suitable for me
              </button>
            </div>
          </div>
        ) : (
          <div id="booking-mismatch" className="py-2">
            <p
              ref={declinedRef}
              id="mismatch-text"
              tabIndex={-1}
              className="m-0 mb-2 text-[16px] leading-[1.5] text-[#1e293b] focus:outline-none"
            >
              Thank you for your interest. This apartment may not match your requirements.
              You&apos;re welcome to close this window or exit the page.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
