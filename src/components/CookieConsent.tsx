import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Cookie } from "lucide-react";
import { loadAdSense, updateConsentMode } from "@/lib/ads";

const STORAGE_KEY = "mds_consent";

/**
 * Banner LGPD de consentimento de cookies.
 * - "granted": habilita disparo de eventos de marketing/analytics (trackClick).
 * - "denied":  bloqueia eventos não-essenciais.
 * Emite o evento window `mds-consent-change` para componentes interessados.
 */
const CookieConsent = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const v = localStorage.getItem(STORAGE_KEY);
      if (!v) setVisible(true);
      updateConsentMode(v === "granted");
      if (v === "granted") loadAdSense();
    } catch {
      /* noop */
    }
    const reopen = () => setVisible(true);
    window.addEventListener("mds-consent-reopen", reopen);
    return () => window.removeEventListener("mds-consent-reopen", reopen);
  }, []);

  const decide = (value: "granted" | "denied") => {
    try {
      localStorage.setItem(STORAGE_KEY, value);
      window.dispatchEvent(
        new CustomEvent("mds-consent-change", { detail: value })
      );
      updateConsentMode(value === "granted");
      if (value === "granted") loadAdSense();
    } catch {
      /* noop */
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Aviso de cookies"
      style={{ bottom: "calc(env(safe-area-inset-bottom, 0px) + 0.5rem)" }}
      className="fixed inset-x-2 z-[60] md:inset-x-auto md:right-4 md:max-w-sm rounded-xl border border-border bg-background/95 backdrop-blur px-3 py-2.5 shadow-xl mb-[6rem] md:mb-0"
    >
      <div className="flex items-center gap-2.5">
        <Cookie className="h-4 w-4 text-secondary shrink-0" aria-hidden />
        <p className="flex-1 text-xs leading-snug text-foreground/85">
          Usamos cookies para medir cliques em CTAs.{" "}
          <Link to="/termos-orcamento-pre-aprovado" className="underline text-secondary">
            Saiba mais
          </Link>
        </p>
      </div>
      <div className="mt-2 flex items-center justify-end gap-2">
        <Button
          size="sm"
          variant="outline"
          className="min-h-11 md:min-h-9 flex-1 md:flex-none"
          onClick={() => decide("denied")}
          aria-label="Recusar cookies de medição"
        >
          Recusar
        </Button>
        <Button
          size="sm"
          variant="whatsapp"
          className="min-h-11 md:min-h-9 flex-1 md:flex-none"
          onClick={() => decide("granted")}
          aria-label="Aceitar cookies de medição"
        >
          Aceitar
        </Button>
      </div>
    </div>
  );
};

export default CookieConsent;
