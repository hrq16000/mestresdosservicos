import { useEffect } from "react";
import { setUserLocation, getUserLocation, detectByIP } from "@/lib/userLocation";
import { logLocationConsent } from "@/lib/locationConsent";

const ASK_KEY = "mds_geo_asked_v1";

/**
 * Solicita GPS uma única vez por sessão/dispositivo, disparado no primeiro scroll
 * de qualquer página. Se o usuário negar ou GPS falhar, faz fallback por IP.
 * Resultado é gravado em localStorage (setUserLocation) e usado pelo quiz/CTAs.
 */
const GlobalLocationPrompt = () => {
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      // Já perguntamos antes? Não repete.
      if (localStorage.getItem(ASK_KEY)) return;
      // Já temos uma localização salva (manual/IP/GPS)? Não pergunta de novo.
      const existing = getUserLocation();
      if (existing && existing.source === "gps") return;
    } catch {}

    let triggered = false;
    const onScroll = () => {
      if (triggered) return;
      triggered = true;
      cleanup();
      try {
        localStorage.setItem(ASK_KEY, String(Date.now()));
      } catch {}

      const ipFallback = async () => {
        try {
          const r = await detectByIP();
          if (r?.city) {
            logLocationConsent({
              source: "ip",
              provider: r.provider || "ip",
              city: r.city,
              region: r.region,
              country: r.country,
              consent: true,
            });
          }
        } catch {}
      };

      if (!navigator.geolocation) {
        void ipFallback();
        return;
      }
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          try {
            const { latitude, longitude } = pos.coords;
            const r = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}&accept-language=pt-BR&zoom=16`,
              { headers: { Accept: "application/json" } }
            );
            const data = await r.json();
            const a = data?.address || {};
            const city = a.city || a.town || a.village || a.municipality || a.county || "";
            const neighborhood = a.suburb || a.neighbourhood || a.quarter || a.city_district || "";
            if (city || neighborhood) {
              setUserLocation({
                city: city || "",
                neighborhood: neighborhood || undefined,
                provider: "nominatim",
                source: "gps",
              });
              logLocationConsent({
                source: "gps",
                provider: "nominatim",
                city,
                neighborhood,
                consent: true,
              });
            } else {
              void ipFallback();
            }
          } catch {
            void ipFallback();
          }
        },
        () => {
          logLocationConsent({ source: "denied", provider: "gps", consent: false });
          void ipFallback();
        },
        { enableHighAccuracy: false, timeout: 8000, maximumAge: 600000 }
      );
    };

    const cleanup = () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("touchmove", onScroll);
      window.removeEventListener("wheel", onScroll);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("touchmove", onScroll, { passive: true });
    window.addEventListener("wheel", onScroll, { passive: true });
    // Fallback: dispara após ~2s mesmo sem interação, para já confirmar a região no Hero.
    const timer = window.setTimeout(() => onScroll(), 2000);
    return () => {
      cleanup();
      window.clearTimeout(timer);
    };
  }, []);

  return null;
};

export default GlobalLocationPrompt;