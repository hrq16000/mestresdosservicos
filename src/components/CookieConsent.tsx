import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Cookie } from "lucide-react";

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
    } catch {
      /* noop */
    }
  }, []);

  const decide = (value: "granted" | "denied") => {
    try {
      localStorage.setItem(STORAGE_KEY, value);
      window.dispatchEvent(
        new CustomEvent("mds-consent-change", { detail: value })
      );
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
      className="fixed inset-x-2 bottom-2 z-[60] md:inset-x-auto md:right-4 md:bottom-4 md:max-w-md rounded-xl border border-border bg-background/95 backdrop-blur p-4 shadow-2xl"
    >
      <div className="flex items-start gap-3">
        <Cookie className="h-5 w-5 text-secondary shrink-0 mt-0.5" aria-hidden />
        <div className="flex-1 text-sm text-foreground">
          <p className="font-semibold mb-1">Sua privacidade</p>
          <p className="text-foreground/80 text-xs leading-relaxed">
            Usamos cookies para medir cliques em CTAs de WhatsApp e melhorar o
            atendimento. Você pode aceitar ou recusar — o site funciona
            normalmente nos dois casos.{" "}
            <Link
              to="/termos-orcamento-pre-aprovado"
              className="underline text-secondary"
            >
              Saiba mais
            </Link>
            .
          </p>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-end gap-2">
        <Button
          size="sm"
          variant="outline"
          onClick={() => decide("denied")}
          aria-label="Recusar cookies de medição"
        >
          Recusar
        </Button>
        <Button
          size="sm"
          variant="whatsapp"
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
