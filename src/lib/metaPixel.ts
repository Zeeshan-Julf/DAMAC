export const META_PIXEL_ID = '29159766070361419';

export type DowntownCustomEvent =
  | 'Downtown_PageView'
  | 'Downtown_Brochure50Percent'
  | 'Downtown_Brochure100Percent'
  | 'Downtown_ViewChargesClick'
  | 'Downtown_ViewingConfirm'
  | 'Downtown_CallNow';

const ALLOWED_EVENTS: ReadonlySet<DowntownCustomEvent> = new Set<DowntownCustomEvent>([
  'Downtown_PageView',
  'Downtown_Brochure50Percent',
  'Downtown_Brochure100Percent',
  'Downtown_ViewChargesClick',
  'Downtown_ViewingConfirm',
  'Downtown_CallNow',
]);

declare global {
  interface Window {
    fbq?: ((...args: unknown[]) => void) & {
      callMethod?: (...args: unknown[]) => void;
      queue?: unknown[];
      loaded?: boolean;
      version?: string;
      push?: (...args: unknown[]) => void;
    };
    _fbq?: unknown;
    __downtownTrackedEvents?: Set<DowntownCustomEvent>;
    __downtownPixelInitialized?: boolean;
    __metaConsentGranted?: boolean;
  }
}

/**
 * Single global, in-memory Set stored directly on window.
 * Persists across React re-renders, remounts, tab switches, and time spent
 * on the page; resets only when a new document loads (refresh or new tab).
 */
export function getTrackedEventsRegistry(): Set<DowntownCustomEvent> {
  if (typeof window === 'undefined') {
    return new Set<DowntownCustomEvent>();
  }
  if (!(window.__downtownTrackedEvents instanceof Set)) {
    window.__downtownTrackedEvents = new Set<DowntownCustomEvent>();
  }
  return window.__downtownTrackedEvents;
}

function hasTrackingConsent(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.__metaConsentGranted === false) return false;
  return true;
}

function ensureFbqQueue(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (typeof window.fbq === 'function') return;

  const fbqStub = function (...args: unknown[]) {
    if (fbqStub.callMethod) {
      fbqStub.callMethod(...args);
    } else {
      fbqStub.queue?.push(args);
    }
  } as NonNullable<Window['fbq']>;

  fbqStub.push = fbqStub;
  fbqStub.loaded = true;
  fbqStub.version = '2.0';
  fbqStub.queue = [];

  window.fbq = fbqStub;
  if (!window._fbq) {
    window._fbq = fbqStub;
  }

  const existingScript = document.querySelector(
    'script[src="https://connect.facebook.net/en_US/fbevents.js"]'
  );
  if (!existingScript) {
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    const firstScript = document.getElementsByTagName('script')[0];
    if (firstScript?.parentNode) {
      firstScript.parentNode.insertBefore(script, firstScript);
    } else {
      document.head.appendChild(script);
    }
  }
}

/**
 * Initializes the Shelters Star - Property Rentals Meta dataset once per document load.
 * Disables automatic configuration before init and never fires standard PageView.
 */
export function initMetaPixel(): boolean {
  if (!hasTrackingConsent() || typeof window === 'undefined') return false;

  if (window.__downtownPixelInitialized === true) {
    return true;
  }

  try {
    ensureFbqQueue();
    if (typeof window.fbq === 'function') {
      window.__downtownPixelInitialized = true;
      window.fbq('set', 'autoConfig', false, META_PIXEL_ID);
      window.fbq('init', META_PIXEL_ID);
      return true;
    }
  } catch {
    // Tracking failures must never prevent visitors from using the website.
  }

  return false;
}

/**
 * Dispatches one of the six approved Downtown custom events exclusively to
 * dataset 29159766070361419 via trackSingleCustom, strictly once per document load.
 */
export function trackDowntownEvent(eventName: DowntownCustomEvent): boolean {
  if (!hasTrackingConsent() || !ALLOWED_EVENTS.has(eventName)) {
    return false;
  }

  const registry = getTrackedEventsRegistry();
  if (registry.has(eventName)) {
    return false;
  }

  if (!initMetaPixel()) {
    return false;
  }

  // Re-check and register in the Set immediately before calling Meta Pixel.
  if (registry.has(eventName)) {
    return false;
  }
  registry.add(eventName);

  try {
    if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
      window.fbq('trackSingleCustom', META_PIXEL_ID, eventName);
      return true;
    }
  } catch {
    // Ignore errors when Meta Pixel is blocked by privacy extensions or network rules.
  }

  return false;
}

export function hasDowntownEventFired(eventName: DowntownCustomEvent): boolean {
  return getTrackedEventsRegistry().has(eventName);
}
