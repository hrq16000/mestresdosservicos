import { getSessionId } from "./userLocation";

export type ConsentSource = "ip" | "gps" | "manual" | "denied" | "error";

export const logLocationConsent = async (params: {
  source: ConsentSource;
  provider?: string;
  city?: string;
  neighborhood?: string;
  region?: string;
  country?: string;
  consent?: boolean;
}) => {
  try {
    const { supabase } = await import("@/integrations/supabase/client");
    await supabase.from("location_consent_log" as any).insert({
      session_id: getSessionId(),
      source: params.source,
      provider: params.provider ?? null,
      city: params.city ?? null,
      neighborhood: params.neighborhood ?? null,
      region: params.region ?? null,
      country: params.country ?? null,
      consent: !!params.consent,
      page_path: typeof window !== "undefined" ? window.location.pathname.slice(0, 300) : null,
      user_agent: typeof navigator !== "undefined" ? navigator.userAgent.slice(0, 300) : null,
    });
  } catch {
    // best-effort; never block UI
  }
};