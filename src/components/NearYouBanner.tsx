import { useEffect, useState } from "react";
import { MapPin, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import {
  detectByIP,
  getUserLocation,
  type UserLocation,
} from "@/lib/userLocation";
import LocationSelector from "./LocationSelector";

const COVERED = [
  "curitiba",
  "são josé dos pinhais",
  "sao jose dos pinhais",
  "pinhais",
  "colombo",
  "araucária",
  "araucaria",
  "campo largo",
];

const isCovered = (city?: string) =>
  !!city && COVERED.includes(city.trim().toLowerCase());

const NearYouBanner = ({ autoOpenOnFailure = true }: { autoOpenOnFailure?: boolean }) => {
  const [loc, setLoc] = useState<UserLocation | null>(null);
  const [status, setStatus] = useState<"loading" | "ok" | "fail" | "manual">(
    "loading"
  );

  useEffect(() => {
    const saved = getUserLocation();
    if (saved) {
      setLoc(saved);
      setStatus("ok");
    } else {
      // tenta detectar silenciosamente por IP
      detectByIP()
        .then((r) => {
          if (r) {
            setLoc(r);
            setStatus("ok");
          } else {
            setStatus("fail");
          }
        })
        .catch(() => setStatus("fail"));
    }
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail as UserLocation | null;
      setLoc(detail);
      setStatus(detail ? "ok" : "manual");
    };
    window.addEventListener("mds-location-change", handler);
    return () => window.removeEventListener("mds-location-change", handler);
  }, []);

  const covered = loc ? isCovered(loc.city) : false;

  return (
    <section
      aria-label="Localização do atendimento"
      className="bg-primary/5 border-y border-primary/10"
    >
      <div className="container py-2.5 md:py-3 flex flex-wrap items-center justify-center gap-2 md:gap-3 text-center">
        {status === "loading" && (
          <p className="inline-flex items-center gap-2 text-xs md:text-sm text-muted-foreground">
            <Loader2 className="h-3.5 w-3.5 motion-safe:animate-spin" />
            Verificando sua região…
          </p>
        )}

        {status === "ok" && loc && (
          <>
            <p className="inline-flex items-center gap-1.5 text-xs md:text-sm text-foreground/90">
              {covered ? (
                <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0" />
              ) : (
                <MapPin className="h-4 w-4 text-primary shrink-0" />
              )}
              <span className="leading-tight">
                {covered ? (
                  <>
                    <strong>Temos prestadores próximos</strong> em{" "}
                    <strong>
                      {loc.neighborhood ? `${loc.neighborhood}, ` : ""}
                      {loc.city}
                    </strong>{" "}
                    — atendemos hoje.
                  </>
                ) : (
                  <>
                    Detectamos <strong>{loc.city}</strong>. Atendimento presencial em
                    Curitiba e Região Metropolitana; remoto para todo o Brasil.
                  </>
                )}
              </span>
            </p>
            <LocationSelector />
          </>
        )}

        {(status === "fail" || status === "manual") && (
          <>
            <p className="inline-flex items-center gap-1.5 text-xs md:text-sm text-foreground/80">
              <AlertCircle className="h-4 w-4 text-secondary shrink-0" />
              <span className="leading-tight">
                Não detectamos sua região automaticamente.{" "}
                <strong>Informe seu bairro, cidade e endereço</strong> para
                acionarmos o prestador mais próximo de você.
              </span>
            </p>
            <LocationSelector autoOpen={status === "fail" && autoOpenOnFailure} />
          </>
        )}
      </div>
    </section>
  );
};

export default NearYouBanner;
