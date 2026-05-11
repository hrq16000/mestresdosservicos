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

export const setUserLocation = (loc: Omit<UserLocation, "updatedAt">) => {
  const full: UserLocation = { ...loc, updatedAt: Date.now() };
  try {
    localStorage.setItem(KEY, JSON.stringify(full));
    window.dispatchEvent(new CustomEvent("mds-location-change", { detail: full }));
  } catch {}
  return full;
};

export const clearUserLocation = () => {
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

export const detectByIP = async (): Promise<UserLocation | null> => {
  for (const p of IP_PROVIDERS) {
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 4000);
      const res = await fetch(p.url, { cache: "no-store", signal: ctrl.signal });
      clearTimeout(t);
      if (!res.ok) continue;
      const data = await res.json();
      const parsed = p.parse(data);
      if (!parsed?.city) continue;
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
    }
  }
  return null;
};

// GPS + reverse geocode via OpenStreetMap (Nominatim). Returns city + neighborhood when available.
export const detectByGPS = (): Promise<UserLocation | null> =>
  new Promise((resolve) => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      resolve(null);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;
          const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}&accept-language=pt-BR&zoom=16`;
          const res = await fetch(url, { headers: { Accept: "application/json" } });
          if (!res.ok) return resolve(null);
          const data = await res.json();
          const a = data?.address || {};
          const city =
            a.city || a.town || a.village || a.municipality || a.county || "";
          const neighborhood =
            a.suburb || a.neighbourhood || a.quarter || a.city_district || "";
          if (!city && !neighborhood) return resolve(null);
          resolve(
            setUserLocation({
              city: city || "",
              neighborhood: neighborhood || undefined,
              provider: "nominatim",
              source: "gps",
            })
          );
        } catch {
          resolve(null);
        }
      },
      () => resolve(null),
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 600000 }
    );
  });
