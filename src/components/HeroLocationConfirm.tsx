import { useEffect, useState } from "react";
import { MapPin, CheckCircle2, Loader2, Pencil } from "lucide-react";
import { detectByIP, getUserLocation, setUserLocation, type UserLocation } from "@/lib/userLocation";
import LocationSelector from "./LocationSelector";
import { trackLocation } from "@/lib/track";

/**
 * Linha inline no Hero (logo abaixo do CTA) confirmando a localização do usuário.
 * - GPS aceito  -> "📍 Você está em Bairro, Cidade ✓"
 * - IP/aprox.   -> "📍 Você está próximo a X? [Sim, é isso] [Corrigir]"
 * - Sem dados   -> "[Informar minha região]"
 */
const HeroLocationConfirm = () => {
  const [loc, setLoc] = useState<UserLocation | null>(null);
  const [loading, setLoading] = useState(true);
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    const saved = getUserLocation();
    if (saved) {
      setLoc(saved);
      setConfirmed(saved.source === "gps" || saved.source === "manual");
      setLoading(false);
    } else {
      detectByIP().then((r) => {
        if (r) setLoc(r);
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
        className="mt-3 inline-flex items-center gap-1.5 text-[11px] md:text-xs text-primary-foreground/70 animate-fade-in"
        aria-label="Detectando localização"
      >
        <Loader2 className="h-3 w-3 animate-spin" />
        Detectando sua região…
      </div>
    );
  }

  if (!loc) {
    return (
      <div className="mt-3 animate-fade-in" aria-label="Informar localização">
        <LocationSelector />
      </div>
    );
  }

  const where = `${loc.neighborhood ? loc.neighborhood + ", " : ""}${loc.city}`;

  if (confirmed || loc.source === "gps") {
    return (
      <div
        className="mt-3 inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[11px] md:text-xs text-primary-foreground/85 animate-fade-in"
        aria-label="Localização confirmada"
      >
        <CheckCircle2 className="h-3.5 w-3.5 text-green-400 shrink-0" />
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
      className="mt-3 inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[11px] md:text-xs text-primary-foreground/85 animate-fade-in"
      aria-label="Confirmar localização"
    >
      <MapPin className="h-3.5 w-3.5 text-secondary shrink-0" />
      <span>
        Você está próximo a <strong className="text-primary-foreground">{where}</strong>?
      </span>
      <button
        type="button"
        onClick={handleConfirm}
        className="inline-flex items-center gap-1 rounded-full bg-secondary/20 hover:bg-secondary/30 text-secondary border border-secondary/40 px-2 py-0.5 font-medium transition-colors"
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
