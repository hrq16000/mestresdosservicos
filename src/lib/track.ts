/**
 * Click/conversion tracking helper.
 * Envia para Google Ads (gtag) + dataLayer (GTM/GA4) sem quebrar se nada existir.
 */
type TrackParams = {
  event: string;
  label?: string;
  category?: string;
  city?: string;
  neighborhood?: string;
  service?: string;
  surface?: string; // ex: "hero", "float", "bairro_page", "price_section"
  value?: number;
  [k: string]: unknown;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackClick(params: TrackParams) {
  try {
    if (typeof window === "undefined") return;
    const payload = {
      event: params.event,
      event_category: params.category ?? "engagement",
      event_label: params.label,
      city: params.city,
      neighborhood: params.neighborhood,
      service: params.service,
      surface: params.surface,
      value: params.value,
      page_path: window.location.pathname,
      timestamp: Date.now(),
    };
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(payload);
    if (typeof window.gtag === "function") {
      window.gtag("event", params.event, payload);
    }
  } catch {
    /* noop — never let tracking break the UI */
  }
}

export const trackWhatsApp = (extra: Omit<TrackParams, "event"> = {}) =>
  trackClick({ event: "whatsapp_click", category: "conversion", ...extra });

export const trackPhone = (extra: Omit<TrackParams, "event"> = {}) =>
  trackClick({ event: "phone_click", category: "conversion", ...extra });
