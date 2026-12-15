import React, {useCallback, useEffect, useRef, useState} from 'react';
import {BookingModal} from './components/BookingModal';
import {CallClarificationSection} from './components/CallClarificationSection';
import {StickyNav} from './components/StickyNav';
import {BROCHURE_PAGES} from './data/brochurePages';
import {
  hasDowntownEventFired,
  initMetaPixel,
  trackDowntownEvent,
} from './lib/metaPixel';

const SCROLL_KEYS = new Set([
  'ArrowDown',
  'ArrowUp',
  'PageDown',
  'PageUp',
  'Home',
  'End',
  ' ',
  'Spacebar',
]);

const BOTTOM_TOLERANCE_PX = 16;

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [barOffset, setBarOffset] = useState(72);

  const headerRef = useRef<HTMLElement | null>(null);
  const brochureRef = useRef<HTMLElement | null>(null);
  const costBreakdownRef = useRef<HTMLImageElement | null>(null);
  const callSectionRef = useRef<HTMLElement | null>(null);

  // Scroll tracking refs (programmatic suppression + resize/image-load protection)
  const programmaticRef = useRef(false);
  const awaitingManualResumeRef = useRef(false);
  const programmaticEndedAtRef = useRef(0);
  const idleTimerRef = useRef<number | null>(null);
  const lastProgressRef = useRef(0);
  const lastScrollYRef = useRef(0);
  const lastLayoutShiftAtRef = useRef(0);
  const lastManualInputAtRef = useRef(0);

  const getBarHeight = useCallback(() => {
    return headerRef.current ? headerRef.current.getBoundingClientRect().height : 60;
  }, []);

  const getBrochureProgress = useCallback(() => {
    const el = brochureRef.current;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    if (rect.height <= 0) return 0;
    const seen = window.innerHeight - rect.top;
    return Math.max(0, Math.min(1, seen / rect.height));
  }, []);

  const syncScrollBaselines = useCallback(() => {
    lastScrollYRef.current = window.scrollY;
    lastProgressRef.current = getBrochureProgress();
  }, [getBrochureProgress]);

  const endProgrammaticScroll = useCallback(
    (interruptedByUser = false) => {
      programmaticRef.current = false;
      programmaticEndedAtRef.current = performance.now();
      if (idleTimerRef.current !== null) {
        window.clearTimeout(idleTimerRef.current);
        idleTimerRef.current = null;
      }
      // Require genuine manual scrolling to resume before counting scroll progress again.
      awaitingManualResumeRef.current = !interruptedByUser;
      syncScrollBaselines();
    },
    [syncScrollBaselines]
  );

  // Initialize Meta Pixel and dispatch Downtown_PageView once per page load
  useEffect(() => {
    initMetaPixel();
    trackDowntownEvent('Downtown_PageView');
  }, []);

  useEffect(() => {
    const syncBarHeight = () => {
      const h = Math.ceil(getBarHeight() + 12);
      setBarOffset(h);
      document.documentElement.style.setProperty('--bar-h', `${h}px`);
    };

    syncBarHeight();
    window.addEventListener('resize', syncBarHeight);
    return () => window.removeEventListener('resize', syncBarHeight);
  }, [getBarHeight]);

  // Update scroll geometry baselines on layout shifts and lazy image loads without firing events
  useEffect(() => {
    const brochureEl = brochureRef.current;
    if (!brochureEl) return;

    const markLayoutShift = () => {
      lastLayoutShiftAtRef.current = performance.now();
      syncScrollBaselines();
    };

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(markLayoutShift);
      resizeObserver.observe(brochureEl);
      resizeObserver.observe(document.documentElement);
    }

    const handleImageLoad = () => {
      markLayoutShift();
    };
    brochureEl.addEventListener('load', handleImageLoad, true);

    return () => {
      resizeObserver?.disconnect();
      brochureEl.removeEventListener('load', handleImageLoad, true);
    };
  }, [syncScrollBaselines]);

  // Genuine user-initiated scroll detection for 50% brochure and 100% page bottom
  useEffect(() => {
    syncScrollBaselines();

    const markManualInput = (fromScrollbarOrPointer = false) => {
      lastManualInputAtRef.current = performance.now();
      if (programmaticRef.current) {
        endProgrammaticScroll(true);
      } else if (awaitingManualResumeRef.current && !fromScrollbarOrPointer) {
        awaitingManualResumeRef.current = false;
      }
    };

    const handleWheel = () => markManualInput(false);
    const handleTouchStart = () => markManualInput(false);
    const handleTouchMove = () => markManualInput(false);
    const handlePointerDown = (e: PointerEvent) => {
      // Ignore clicks on buttons/links so clicking View Charges does not look like manual scrolling
      const target = e.target as HTMLElement | null;
      if (target && target.closest('button, a')) return;
      markManualInput(true);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (SCROLL_KEYS.has(e.key)) {
        markManualInput(false);
      }
    };

    const isAtDocumentBottom = (): boolean => {
      const brochureEl = brochureRef.current;
      const callEl = callSectionRef.current;
      if (!brochureEl || !callEl) return false;

      const brochureRect = brochureEl.getBoundingClientRect();
      const callRect = callEl.getBoundingClientRect();

      // Guard against premature bottom detection while layout or brochure height is incomplete
      if (brochureRect.height <= window.innerHeight || callRect.height <= 0) {
        return false;
      }

      const docEl = document.documentElement;
      const reachedDocBottom =
        window.scrollY + window.innerHeight >= docEl.scrollHeight - BOTTOM_TOLERANCE_PX;
      const callSectionVisible =
        callRect.bottom <= window.innerHeight + BOTTOM_TOLERANCE_PX;

      return reachedDocBottom && callSectionVisible;
    };

    const handleScroll = () => {
      const currentY = window.scrollY;
      const deltaY = currentY - lastScrollYRef.current;
      lastScrollYRef.current = currentY;

      if (programmaticRef.current) {
        if (idleTimerRef.current !== null) {
          window.clearTimeout(idleTimerRef.current);
        }
        idleTimerRef.current = window.setTimeout(
          () => endProgrammaticScroll(false),
          250
        );
        lastProgressRef.current = getBrochureProgress();
        return;
      }

      const now = performance.now();
      const hasRecentManualInput = now - lastManualInputAtRef.current <= 800;
      const isRecentLayoutShift = now - lastLayoutShiftAtRef.current <= 150;
      const pastProgrammaticCooldown =
        now - programmaticEndedAtRef.current > 150;

      // After programmatic scroll finishes, resume only on manual input or clear non-resize scrollbar drag
      if (awaitingManualResumeRef.current) {
        if (
          !hasRecentManualInput &&
          (!pastProgrammaticCooldown || Math.abs(deltaY) < 2 || isRecentLayoutShift)
        ) {
          lastProgressRef.current = getBrochureProgress();
          return;
        }
        awaitingManualResumeRef.current = false;
      }

      // Do not treat zero-delta or layout-shift scroll anchoring events as manual scrolling
      if (deltaY <= 0 || (isRecentLayoutShift && !hasRecentManualInput)) {
        lastProgressRef.current = getBrochureProgress();
        return;
      }

      const currentProgress = getBrochureProgress();

      // 50% brochure content milestone (manual downward scroll crossing 50%)
      if (
        !hasDowntownEventFired('Downtown_Brochure50Percent') &&
        lastProgressRef.current < 0.5 &&
        currentProgress >= 0.5
      ) {
        trackDowntownEvent('Downtown_Brochure50Percent');
      }

      // 100% bottom milestone including the final Call Now section
      if (
        !hasDowntownEventFired('Downtown_Brochure100Percent') &&
        isAtDocumentBottom()
      ) {
        trackDowntownEvent('Downtown_Brochure100Percent');
      }

      lastProgressRef.current = currentProgress;
    };

    const handleScrollEnd = () => {
      if (programmaticRef.current) {
        endProgrammaticScroll(false);
      }
    };

    window.addEventListener('scroll', handleScroll, {passive: true});
    window.addEventListener('scrollend', handleScrollEnd);
    window.addEventListener('wheel', handleWheel, {passive: true});
    window.addEventListener('touchstart', handleTouchStart, {passive: true});
    window.addEventListener('touchmove', handleTouchMove, {passive: true});
    window.addEventListener('pointerdown', handlePointerDown, {passive: true});
    window.addEventListener('keydown', handleKeyDown, {passive: true});

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('scrollend', handleScrollEnd);
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
      if (idleTimerRef.current !== null) {
        window.clearTimeout(idleTimerRef.current);
      }
    };
  }, [endProgrammaticScroll, getBrochureProgress, syncScrollBaselines]);

  const scrollToCostBreakdown = useCallback(() => {
    const target = costBreakdownRef.current;
    if (!target) return;

    const top = Math.max(
      0,
      target.getBoundingClientRect().top + window.scrollY - getBarHeight() - 12
    );
    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    programmaticRef.current = true;
    awaitingManualResumeRef.current = false;
    if (idleTimerRef.current !== null) {
      window.clearTimeout(idleTimerRef.current);
    }

    // If already at the exact target position, no scroll event will fire; release safely
    const alreadyAtTarget = Math.abs(window.scrollY - top) < 2;
    idleTimerRef.current = window.setTimeout(
      () => endProgrammaticScroll(false),
      alreadyAtTarget || prefersReducedMotion ? 120 : 1800
    );

    try {
      window.scrollTo({
        top,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    } catch {
      window.scrollTo(0, top);
    }
  }, [endProgrammaticScroll, getBarHeight]);

  const handleViewChargesClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    trackDowntownEvent('Downtown_ViewChargesClick');
    scrollToCostBreakdown();
  };

  const handleBookViewingClick = () => {
    // Do NOT trigger Downtown_ViewingConfirm when opening the popup
    setIsModalOpen(true);
  };

  const handleConfirmViewing = () => {
    trackDowntownEvent('Downtown_ViewingConfirm');
  };

  const handleReviewChargesFromModal = () => {
    setIsModalOpen(false);
    // Slight delay allows body overflow to unlock before scrolling
    window.setTimeout(() => {
      scrollToCostBreakdown();
    }, 30);
  };

  const handleCallClarificationClick = () => {
    trackDowntownEvent('Downtown_CallNow');
  };

  return (
    <div className="min-h-screen bg-white text-[#0f172a]">
      <StickyNav
        headerRef={headerRef}
        onBookViewingClick={handleBookViewingClick}
        onViewChargesClick={handleViewChargesClick}
      />

      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirmViewing={handleConfirmViewing}
        onReviewCharges={handleReviewChargesFromModal}
      />

      <main>
        <h1 className="sr-only">
          DAMAC Maison The Distinction – Furnished 3 Bedroom Apartment for Rent,
          Downtown Dubai | AED 180,000 per year | Shelters Star Real Estate LLC
        </h1>

        <section
          ref={brochureRef}
          aria-label="Property brochure, 32 pages"
          className="mx-auto flex max-w-[1100px] flex-col items-center gap-[5px] py-[12px]"
        >
          {BROCHURE_PAGES.map((page) => {
            const isFirst = page.pageNumber === 1;
            const isSecond = page.pageNumber === 2;
            const isCost = Boolean(page.isCostBreakdown);

            return (
              <img
                key={page.pageNumber}
                ref={isCost ? costBreakdownRef : undefined}
                id={isCost ? 'cost-breakdown' : undefined}
                src={page.src}
                width={page.width}
                height={page.height}
                alt={page.alt}
                loading={isFirst || isSecond ? 'eager' : 'lazy'}
                fetchPriority={isFirst ? 'high' : undefined}
                decoding={isFirst ? 'sync' : 'async'}
                className="block w-full max-w-[1100px] h-auto"
                style={{
                  aspectRatio: `${page.width}/${page.height}`,
                  scrollMarginTop: `${barOffset}px`,
                }}
              />
            );
          })}
        </section>

        <CallClarificationSection
          sectionRef={callSectionRef}
          onCallClick={handleCallClarificationClick}
        />
      </main>
    </div>
  );
}
