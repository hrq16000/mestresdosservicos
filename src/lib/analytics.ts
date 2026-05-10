/**
 * Lightweight analytics dispatcher.
 * - Pushes to dataLayer (GTM-friendly)
 * - Calls window.gtag if present (GA4)
 * - Always logs to console in dev for debugging
 */
type EventParams = Record<string, string | number | boolean | undefined | null>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const track = (event: string, params: EventParams = {}) => {
  const payload = { event, ...params, ts: Date.now() };
  try {
    if (typeof window === "undefined") return;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(payload);
    if (typeof window.gtag === "function") {
      window.gtag("event", event, params);
    }
    if (import.meta.env.DEV) {
      // eslint-disable-next-line no-console
      console.debug("[analytics]", event, params);
    }
  } catch {
    /* never throw from analytics */
  }
};

export const trackWhatsApp = (source: string, extra: EventParams = {}) =>
  track("whatsapp_click", { source, ...extra });

export const trackLeadSubmit = (source: string, extra: EventParams = {}) =>
  track("lead_submit", { source, ...extra });

export const trackBlogSearch = (query: string, results: number) =>
  track("blog_search", { query: query.slice(0, 80), results });

export const trackBlogFilter = (category: string) =>
  track("blog_filter_category", { category });
