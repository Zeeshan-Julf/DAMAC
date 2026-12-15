export const META_PIXEL_ID = '29159766070361419';

export type DowntownCustomEvent =
  | 'Downtown_PageView'
  | 'Downtown_Brochure50Percent'
  | 'Downtown_Brochure100Percent'
  | 'Downtown_ViewChargesClick'
  | 'Downtown_ViewingConfirm'
  | 'Downtown_CallNow';

interface TrackingState {
  initialized: boolean;
  events: Record<DowntownCustomEvent, boolean>;
}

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
    __downtownTrackingState?: TrackingState;
    __metaConsentGranted?: boolean;
  }
}

function createInitialState(): TrackingState {
  return {
    initialized: false,
    events: {
      Downtown_PageView: false,
      Downtown_Brochure50Percent: false,
      Downtown_Brochure100Percent: false,
      Downtown_ViewChargesClick: false,
      Downtown_ViewingConfirm: false,
      Downtown_CallNow: false,
    },
  };
}

/**
 * Purely in-memory state on window so flags survive React Strict Mode remounts
 * and Vite HMR while resetting completely on every page refresh or reopen.
 */
function getTrackingState(): TrackingState {
  if (typeof window === 'undefined') {
    return createInitialState();
  }
  if (!window.__downtownTrackingState) {
    window.__downtownTrackingState = createInitialState();
  }
  return window.__downtownTrackingState;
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
 * Initializes the Shelters Star - Property Rentals Meta dataset once per page load.
 * Does NOT fire the standard PageView event.
 */
export function initMetaPixel(): boolean {
  if (!hasTrackingConsent()) return false;

  const state = getTrackingState();
  if (state.initialized) return true;

  try {
    ensureFbqQueue();
    if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
      window.fbq('set', 'autoConfig', false, META_PIXEL_ID);
      window.fbq('init', META_PIXEL_ID);
      state.initialized = true;
      return true;
    }
  } catch {
    // Tracking failures must never prevent visitors from using the website.
  }

  return false;
}

/**
 * Dispatches one of the six approved Downtown custom events exclusively to
 * dataset 29159766070361419 via trackSingleCustom, at most once per page load.
 */
export function trackDowntownEvent(eventName: DowntownCustomEvent): boolean {
  if (!hasTrackingConsent()) return false;

  const state = getTrackingState();
  if (state.events[eventName]) {
    return false;
  }

  if (!initMetaPixel()) {
    return false;
  }

  // Mark as fired before calling fbq to prevent duplicate/re-entrant triggers.
  state.events[eventName] = true;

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
  return getTrackingState().events[eventName];
}
