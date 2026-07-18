import { supabase } from "@/integrations/supabase/client";

export const TERMS_VERSION = "os-2026-07-18";

export type ServiceOrderPayload = {
  name: string;
  whatsapp: string;
  address?: string;
  description?: string;
  mediaRefs?: unknown[];
  acceptedTerms: boolean;
  acceptedNoRefund: boolean;
};

const genProtocol = () => {
  const d = new Date();
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  const rand = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `OS-${ymd}-${rand}`;
};

const detectDevice = () => {
  if (typeof navigator === "undefined") return "unknown";
  const ua = navigator.userAgent;
  if (/mobile/i.test(ua)) return "mobile";
  if (/tablet|ipad/i.test(ua)) return "tablet";
  return "desktop";
};

const fetchIp = async (): Promise<string | null> => {
  try {
    const r = await fetch("https://api.ipify.org?format=json", { cache: "no-store" });
    const j = await r.json();
    return j?.ip ?? null;
  } catch {
    return null;
  }
};

const fetchGeo = (): Promise<GeolocationPosition | null> =>
  new Promise((resolve) => {
    if (typeof navigator === "undefined" || !navigator.geolocation) return resolve(null);
    const timeout = setTimeout(() => resolve(null), 4000);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        clearTimeout(timeout);
        resolve(pos);
      },
      () => {
        clearTimeout(timeout);
        resolve(null);
      },
      { enableHighAccuracy: false, timeout: 3500, maximumAge: 60_000 },
    );
  });

export const submitServiceOrder = async (payload: ServiceOrderPayload) => {
  if (!payload.acceptedTerms || !payload.acceptedNoRefund) {
    throw new Error("Aceite obrigatório dos termos e da política pós-24h.");
  }
  const [ip, geoPos] = await Promise.all([fetchIp(), fetchGeo()]);
  const protocol = genProtocol();
  const row = {
    protocol,
    name: payload.name.trim().slice(0, 120),
    whatsapp: payload.whatsapp.replace(/\D/g, "").slice(0, 20),
    address: payload.address?.trim().slice(0, 500) ?? null,
    description: payload.description?.trim().slice(0, 2000) ?? null,
    media_refs: (payload.mediaRefs ?? []) as unknown as never,
    ip_address: ip,
    geo: geoPos
      ? {
          lat: geoPos.coords.latitude,
          lng: geoPos.coords.longitude,
          accuracy: geoPos.coords.accuracy,
        }
      : null,
    user_agent: typeof navigator !== "undefined" ? navigator.userAgent.slice(0, 500) : null,
    device: detectDevice(),
    viewport:
      typeof window !== "undefined" ? `${window.innerWidth}x${window.innerHeight}` : null,
    route: typeof window !== "undefined" ? window.location.pathname : null,
    terms_version: TERMS_VERSION,
    accepted_terms: payload.acceptedTerms,
    accepted_no_refund: payload.acceptedNoRefund,
  };
  const { error } = await supabase.from("service_orders").insert([row]);
  if (error) throw error;
  return { protocol };
};
