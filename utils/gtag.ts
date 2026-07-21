export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-MOCKPLAY12';

// Declare global window properties for TypeScript
declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
    dataLayer?: any[];
    // Hook to intercept events in real-time for our visual debugger
    __ga4_playground_event_callback__?: (event: GAEvent) => void;
  }
}

export interface GAEvent {
  name: string;
  params?: Record<string, any>;
  timestamp: string; // ISO string for client-side serialization
  isMock: boolean;
}

/**
 * Standard page_view tracking.
 * Google Analytics 4 handles history-change-based pageviews automatically
 * under "Enhanced Measurement", but this utility allows manual pageview triggers if needed.
 */
export const pageview = (url: string) => {
  if (typeof window === 'undefined') return;

  const params = {
    page_path: url,
    page_location: window.location.href,
    page_title: document.title,
  };

  if (window.gtag) {
    window.gtag('config', GA_MEASUREMENT_ID, params);
  }

  triggerVisualDebugger('page_view', params);
};

/**
 * Sends a custom or standard GA4 event.
 * @param eventName The event name (e.g. 'generate_lead', 'purchase', 'feature_interaction')
 * @param params Event parameters (e.g. { feature_name: 'xyz' })
 */
export const trackEvent = (eventName: string, params?: Record<string, any>) => {
  if (typeof window === 'undefined') return;

  if (window.gtag) {
    window.gtag('event', eventName, params);
  }

  triggerVisualDebugger(eventName, params);
};

// Utility to dispatch event details to the React context UI logger
const triggerVisualDebugger = (eventName: string, params?: Record<string, any>) => {
  if (typeof window === 'undefined') return;

  if (window.__ga4_playground_event_callback__) {
    window.__ga4_playground_event_callback__({
      name: eventName,
      params: params || {},
      timestamp: new Date().toISOString(),
      isMock: !window.gtag, // True if the actual GA script failed to load (e.g. due to adblockers or empty measurement ID)
    });
  }
};
