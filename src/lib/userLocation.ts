// Helpers for detecting/storing user city + neighborhood, used to personalize WhatsApp messages.

export type UserLocation = {
  city: string;
  neighborhood?: string;
  source: "manual" | "gps" | "ip";
  updatedAt: number;
};

const KEY = "mds_user_location_v1";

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

// IP-based detection — free, no key (ipapi.co). Returns city/region only.
export const detectByIP = async (): Promise<UserLocation | null> => {
  try {
    const res = await fetch("https://ipapi.co/json/", { cache: "no-store" });
    if (!res.ok) return null;
    const data = await res.json();
    if (!data?.city) return null;
    return setUserLocation({
      city: String(data.city),
      neighborhood: undefined,
      source: "ip",
    });
  } catch {
    return null;
  }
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
