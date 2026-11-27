import { useEffect, useRef, useState } from "react";
import { MapPin, CheckCircle2, Loader2, Pencil } from "lucide-react";
import { detectByIP, getUserLocation, setUserLocation, type UserLocation } from "@/lib/userLocation";
import LocationSelector from "./LocationSelector";
import { trackClick, trackLocation } from "@/lib/track";

/**
 * Linha inline no Hero (logo abaixo do CTA) confirmando a localização do usuário.
 * - GPS aceito  -> "📍 Você está em Bairro, Cidade ✓"
 * - IP/aprox.   -> "📍 Você está próximo a X? [Sim, é isso] [Corrigir]"
 * - Sem dados   -> "[Informar minha região]"
 */
/** Garante um único evento de autofill por sessão, mesmo com re-render/StrictMode. */
const IP_AUTOFILL_FLAG = "mds_geo_city_autofill_ip";
const trackIpAutofillOnce = (loc: UserLocation) => {
  try {
    if (sessionStorage.getItem(IP_AUTOFILL_FLAG)) return;
    sessionStorage.setItem(IP_AUTOFILL_FLAG, "1");
  } catch {
    return;
  }
  trackClick({
    event: "geo_city_autofill_ip",
    category: "engagement",
    label: "ip_used",
    city: loc.city,
    neighborhood: loc.neighborhood,
    surface: "hero_confirm",
  });
};

const HeroLocationConfirm = () => {
  const [loc, setLoc] = useState<UserLocation | null>(null);
  const [loading, setLoading] = useState(true);
  const [confirmed, setConfirmed] = useState(false);
  const trackedRef = useRef(false);

  useEffect(() => {
    const saved = getUserLocation();
    if (saved) {
      setLoc(saved);
      setConfirmed(saved.source === "gps" || saved.source === "manual");
      setLoading(false);
    } else {
      detectByIP().then((r) => {
        if (r) {
          setLoc(r);
          if (!trackedRef.current) {
            trackedRef.current = true;
            trackIpAutofillOnce(r);
          }
        }
        setLoading(false);
      }).catch(() => setLoading(false));
    }
    const onChange = (e: Event) => {
      const d = (e as CustomEvent).detail as UserLocation | null;
      setLoc(d);
      setConfirmed(!!d && (d.source === "gps" || d.source === "manual"));
    };
    window.addEventListener("mds-location-change", onChange);
    return () => window.removeEventListener("mds-location-change", onChange);
  }, []);

  const handleConfirm = () => {
    if (!loc) return;
    setUserLocation({ ...loc, source: "manual", provider: loc.provider });
    setConfirmed(true);
    trackLocation("manual_corrected", {
      city: loc.city,
      neighborhood: loc.neighborhood,
      surface: "hero_confirm",
    });
  };

  if (loading) {
    return (
      <div
        className="mt-3 inline-flex items-center gap-1.5 text-[11px] md:text-xs text-primary-foreground/70 transition-opacity duration-300"
        aria-label="Detectando localização"
        aria-live="polite"
        aria-busy="true"
      >
        <Loader2 className="h-3 w-3 motion-safe:animate-spin" />
        <span>Detectando sua região…</span>
        <span className="h-3 w-24 rounded bg-primary-foreground/15 motion-safe:animate-pulse" aria-hidden="true" />
      </div>
    );
  }

  if (!loc) {
    return (
      <div className="mt-3" aria-label="Informar localização">
        <LocationSelector />
      </div>
    );
  }

  const where = `${loc.neighborhood ? loc.neighborhood + ", " : ""}${loc.city}`;

  if (confirmed || loc.source === "gps") {
    return (
      <div
        className="mt-3 inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[11px] md:text-xs text-primary-foreground/85 transition-opacity duration-300"
        aria-label="Localização confirmada"
        aria-live="polite"
      >
        <CheckCircle2 className="h-3.5 w-3.5 text-green-400 shrink-0" />
        <span className="rounded-full border border-green-400/40 bg-green-400/15 px-1.5 py-0.5 font-medium text-green-300">
          Confirmado
        </span>
        <span>
          Você está em <strong className="text-primary-foreground">{where}</strong>
        </span>
        <LocationSelector />
      </div>
    );
  }

  // IP / approximate -> ask confirm
  return (
    <div
      className="mt-3 inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[11px] md:text-xs text-primary-foreground/85 transition-opacity duration-300"
      aria-label="Confirmar localização"
      aria-live="polite"
    >
      <MapPin className="h-3.5 w-3.5 text-secondary shrink-0" />
      <span className="rounded-full border border-secondary/40 bg-secondary/15 px-1.5 py-0.5 font-medium text-secondary">
        Detectado
      </span>
      <span>
        Você está próximo a <strong className="text-primary-foreground">{where}</strong>?
      </span>
      <button
        type="button"
        onClick={handleConfirm}
        className="inline-flex items-center gap-1 rounded-full bg-secondary/20 hover:bg-secondary/30 text-secondary border border-secondary/40 px-3 min-h-10 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
      >
        <CheckCircle2 className="h-3 w-3" /> Sim, é isso
      </button>
      <span className="inline-flex items-center gap-1 text-primary-foreground/70">
        <Pencil className="h-3 w-3" />
        <LocationSelector />
      </span>
    </div>
  );
};

export default HeroLocationConfirm;
