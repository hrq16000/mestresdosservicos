// Helpers for detecting/storing user city + neighborhood, used to personalize WhatsApp messages.

export type UserLocation = {
  city: string;
  neighborhood?: string;
  region?: string;
  country?: string;
  provider?: string;
  source: "manual" | "gps" | "ip";
  updatedAt: number;
};

const KEY = "mds_user_location_v1";
const SESSION_KEY = "mds_session_id_v1";
const REVERSE_CACHE_KEY = "mds_reverse_geocode_cache_v1";
const REVERSE_CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24h
const REVERSE_CACHE_MAX = 30;

type ReverseGeocodeResult = { city: string; neighborhood?: string };

export type GeoErrorCode = "denied" | "unavailable" | "timeout" | "unsupported" | "other";

/**
 * Consulta silenciosa do estado da permissão de geolocalização, sem disparar prompt.
 * Retorna null quando a Permissions API não está disponível (alguns navegadores).
 */
export const getGeoPermissionState = async (): Promise<PermissionState | null> => {
  try {
    if (typeof navigator === "undefined" || !("permissions" in navigator)) return null;
    const status: PermissionStatus = await navigator.permissions.query({
      name: "geolocation" as PermissionName,
    });
    return status?.state ?? null;
  } catch {
    return null;
  }
};

/**
 * Cache local de reverse-geocode para evitar refazer chamadas ao Nominatim
 * quando o usuário volta atrás, troca a cidade ou reabre o quiz.
 * Chave: lat,lon arredondado a 4 casas (~11m). Mantém apenas REVERSE_CACHE_MAX
 * entradas (FIFO) e TTL de 24h.
 */
const reverseKey = (lat: number, lon: number) =>
  `${lat.toFixed(4)},${lon.toFixed(4)}`;

export const getCachedReverseGeocode = (
  lat: number,
  lon: number,
): ReverseGeocodeResult | null => {
  try {
    const raw = localStorage.getItem(REVERSE_CACHE_KEY);
    if (!raw) return null;
    const obj = JSON.parse(raw) as Record<string, { v: ReverseGeocodeResult; t: number }>;
    const hit = obj[reverseKey(lat, lon)];
    if (!hit) return null;
    if (Date.now() - hit.t > REVERSE_CACHE_TTL_MS) return null;
    return hit.v;
  } catch {
    return null;
  }
};

export const setCachedReverseGeocode = (
  lat: number,
  lon: number,
  v: ReverseGeocodeResult,
) => {
  try {
    const raw = localStorage.getItem(REVERSE_CACHE_KEY);
    const obj = (raw ? JSON.parse(raw) : {}) as Record<
      string,
      { v: ReverseGeocodeResult; t: number }
    >;
    obj[reverseKey(lat, lon)] = { v, t: Date.now() };
    // Limita a REVERSE_CACHE_MAX entradas (remove as mais antigas)
    const entries = Object.entries(obj);
    if (entries.length > REVERSE_CACHE_MAX) {
      entries.sort((a, b) => a[1].t - b[1].t);
      const trimmed = entries.slice(entries.length - REVERSE_CACHE_MAX);
      const next: typeof obj = {};
      for (const [k, val] of trimmed) next[k] = val;
      localStorage.setItem(REVERSE_CACHE_KEY, JSON.stringify(next));
    } else {
      localStorage.setItem(REVERSE_CACHE_KEY, JSON.stringify(obj));
    }
  } catch {}
};

export const getSessionId = (): string => {
  try {
    let s = localStorage.getItem(SESSION_KEY);
    if (!s) {
      s = (crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2)) + "-" + Date.now().toString(36);
      localStorage.setItem(SESSION_KEY, s);
    }
    return s;
  } catch {
    return "anon";
  }
};

export const getUserLocation = (): UserLocation | null => {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    return JSON.parse(raw) as UserLocation;
  } catch {
    return null;
  }
};

// Revision also protects against manual edits/clear while an IP request is pending.
let locationRevision = 0;

export const setUserLocation = (loc: Omit<UserLocation, "updatedAt">) => {
  locationRevision++;
  const full: UserLocation = { ...loc, updatedAt: Date.now() };
  try {
    localStorage.setItem(KEY, JSON.stringify(full));
    window.dispatchEvent(new CustomEvent("mds-location-change", { detail: full }));
  } catch {}
  return full;
};

export const clearUserLocation = () => {
  locationRevision++;
  try {
    localStorage.removeItem(KEY);
    window.dispatchEvent(new CustomEvent("mds-location-change", { detail: null }));
  } catch {}
};

// Multiple IP geolocation providers, used in cascade. All free, no API key,
// CORS-friendly. Try in order until one returns a city.
type IPProvider = {
  name: string;
  url: string;
  parse: (data: any) => { city?: string; region?: string; country?: string } | null;
};

const IP_PROVIDERS: IPProvider[] = [
  {
    name: "ipwho.is",
    url: "https://ipwho.is/?fields=success,city,region,country",
    parse: (d) => (d?.success === false ? null : { city: d?.city, region: d?.region, country: d?.country }),
  },
  {
    name: "geojs.io",
    url: "https://get.geojs.io/v1/ip/geo.json",
    parse: (d) => ({ city: d?.city, region: d?.region, country: d?.country_name || d?.country }),
  },
  {
    name: "ipapi.co",
    url: "https://ipapi.co/json/",
    parse: (d) => ({ city: d?.city, region: d?.region, country: d?.country_name }),
  },
];

// Coalesce concurrent callers and let automatic surfaces reuse a freshly
// detected IP location without refreshing storage or emitting another event.
// Explicit requests retain the ability to refresh an existing location.
let ipInFlight: Promise<UserLocation | null> | null = null;
const RECENT_IP_MS = 30_000;

const lookupByIP = async (
  revision: number,
  initialLocation: UserLocation | null,
): Promise<UserLocation | null> => {
  const stillCurrent = () =>
    locationRevision === revision &&
    JSON.stringify(getUserLocation()) === JSON.stringify(initialLocation);

  for (const p of IP_PROVIDERS) {
    if (!stillCurrent()) return null;
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 4000);
    try {
      const res = await fetch(p.url, { cache: "no-store", signal: ctrl.signal });
      if (!res.ok) continue;
      const data = await res.json();
      const parsed = p.parse(data);
      if (!parsed?.city) continue;
      // Never replace a location confirmed/cleared while the request was pending.
      if (!stillCurrent()) return null;
      return setUserLocation({
        city: String(parsed.city),
        neighborhood: undefined,
        region: parsed.region,
        country: parsed.country,
        provider: p.name,
        source: "ip",
      });
    } catch {
      // try next provider
    } finally {
      clearTimeout(t);
    }
  }
  return null;
};

export const detectByIP = (
  { reuseRecent = false }: { reuseRecent?: boolean } = {},
): Promise<UserLocation | null> => {
  const current = getUserLocation();
  if (reuseRecent) {
    if (current?.source === "manual" || current?.source === "gps") {
      return Promise.resolve(null);
    }
    const age = current ? Date.now() - current.updatedAt : Infinity;
    if (current?.source === "ip" && current.city && age >= 0 && age < RECENT_IP_MS) {
      return Promise.resolve(current);
    }
  }
  if (ipInFlight) return ipInFlight;
  ipInFlight = lookupByIP(locationRevision, current).finally(() => {
    ipInFlight = null;
  });
  return ipInFlight;
};

// GPS + reverse geocode via OpenStreetMap (Nominatim). Returns city + neighborhood when available.
export const detectByGPS = (): Promise<UserLocation | null> =>
  detectByGPSDetailed().then((r) => r.loc);

/**
 * Versão detalhada do detectByGPS — devolve também o motivo da falha
 * (`denied`, `timeout`, `unavailable`, `unsupported`) para que a UI
 * possa decidir entre cair silenciosamente para IP ou mostrar mensagem.
 */
export const detectByGPSDetailed = (): Promise<{ loc: UserLocation | null; error?: GeoErrorCode }> =>
  new Promise((resolve) => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      resolve({ loc: null, error: "unsupported" });
      return;
    }
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;
          // Cache hit?
          const cached = getCachedReverseGeocode(latitude, longitude);
          if (cached) {
            return resolve({
              loc: setUserLocation({
                city: cached.city || "",
                neighborhood: cached.neighborhood,
                provider: "nominatim-cache",
                source: "gps",
              }),
            });
          }
          const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}&accept-language=pt-BR&zoom=16`;
          const res = await fetch(url, { headers: { Accept: "application/json" } });
          if (!res.ok) return resolve({ loc: null, error: "other" });
          const data = await res.json();
          const a = data?.address || {};
          const city =
            a.city || a.town || a.village || a.municipality || a.county || "";
          const neighborhood =
            a.suburb || a.neighbourhood || a.quarter || a.city_district || "";
          if (!city && !neighborhood) return resolve({ loc: null, error: "other" });
          setCachedReverseGeocode(latitude, longitude, { city, neighborhood: neighborhood || undefined });
          resolve({
            loc: setUserLocation({
              city: city || "",
              neighborhood: neighborhood || undefined,
              provider: "nominatim",
              source: "gps",
            }),
          });
        } catch {
          resolve({ loc: null, error: "other" });
        }
      },
      (err) => {
        const code =
          err?.code === 1 ? "denied" :
          err?.code === 2 ? "unavailable" :
          err?.code === 3 ? "timeout" : "other";
        resolve({ loc: null, error: code });
      },
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 60000 }
    );
  });
