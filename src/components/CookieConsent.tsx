import { useEffect, useState } from "react";
import { Link } from "@/lib/router-compat";
import { Button } from "@/components/ui/button";
import { Cookie } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import {
  CONSENT_POLICY_VERSION,
  getConsentSessionId,
  loadAdSense,
  readConsentPreferences,
  updateConsentMode,
  type ConsentChoice,
} from "@/lib/ads";

const STORAGE_KEY = "mds_consent";

/**
 * Banner LGPD de consentimento de cookies.
 * - "granted": habilita disparo de eventos de marketing/analytics (trackClick).
 * - "denied":  bloqueia eventos não-essenciais.
 * Emite o evento window `mds-consent-change` para componentes interessados.
 */
const CookieConsent = () => {
  // Mesmo markup no servidor e na primeira renderização do cliente.
  // O atributo no <html> evita flash para quem já escolheu ou navega sem JS.
  const [visible, setVisible] = useState(true);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const show = (next: boolean) => {
      document.documentElement.toggleAttribute("data-mds-cookie-visible", next);
      setVisible(next);
    };
    try {
      const v = localStorage.getItem(STORAGE_KEY);
      show(!v);
      const preferences = readConsentPreferences();
      updateConsentMode(preferences);
      if (preferences.ads) loadAdSense();
    } catch {
      show(true);
    }
    setHydrated(true);
    const reopen = () => show(true);
    window.addEventListener("mds-consent-reopen", reopen);
    return () => window.removeEventListener("mds-consent-reopen", reopen);
  }, []);

  const decide = (choice: ConsentChoice) => {
    const value = choice === "all" ? "granted" : choice;
    const preferences = {
      analytics: choice === "all" || choice === "analytics",
      ads: choice === "all",
    };
    try {
      localStorage.setItem(STORAGE_KEY, value);
      window.dispatchEvent(
        new CustomEvent("mds-consent-change", { detail: value })
      );
      updateConsentMode(preferences);
      if (preferences.ads) loadAdSense();
      void supabase.from("consent_preferences").insert({
        session_id: getConsentSessionId(),
        analytics_storage: preferences.analytics,
        ad_storage: preferences.ads,
        ad_user_data: preferences.ads,
        ad_personalization: preferences.ads,
        policy_version: CONSENT_POLICY_VERSION,
        page_path: window.location.pathname.slice(0, 300),
        user_agent: navigator.userAgent.slice(0, 500),
      }).then(undefined, () => {});
    } catch {
      /* noop */
    }
    document.documentElement.removeAttribute("data-mds-cookie-visible");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      data-mds-cookie-banner=""
      role="dialog"
      aria-live="polite"
      aria-label="Aviso de cookies"
      style={{ bottom: "calc(env(safe-area-inset-bottom, 0px) + 0.5rem)" }}
      className="fixed inset-x-2 z-[60] md:inset-x-auto md:right-4 md:max-w-sm rounded-xl border border-border bg-background px-3 py-2.5 shadow-xl mb-[6rem] md:mb-0"
    >
      <div className="flex items-center gap-2.5">
        <Cookie className="h-4 w-4 text-secondary shrink-0" aria-hidden />
        <p className="flex-1 text-xs leading-snug text-foreground/85">
          Cookies de analytics medem o uso; cookies de anúncios permitem personalização. Você escolhe cada finalidade.{" "}
          <Link to="/politica-de-cookies-e-anuncios" className="underline text-secondary">
            Política de Cookies
          </Link>
        </p>
      </div>
      <div className="mt-2 flex flex-wrap items-center justify-end gap-2">
        <Button
          size="sm"
          variant="outline"
          className="min-h-11 md:min-h-9 flex-1 md:flex-none"
          disabled={!hydrated}
          onClick={() => decide("denied")}
          aria-label="Recusar cookies de medição"
        >
          Recusar
        </Button>
        <Button
          size="sm"
          variant="outline"
          className="min-h-11 md:min-h-9 flex-1 md:flex-none"
          disabled={!hydrated}
          onClick={() => decide("analytics")}
          aria-label="Aceitar apenas cookies de analytics"
        >
          Só analytics
        </Button>
        <Button
          size="sm"
          variant="whatsapp"
          className="min-h-11 md:min-h-9 flex-1 md:flex-none"
          disabled={!hydrated}
          onClick={() => decide("all")}
          aria-label="Aceitar cookies de medição"
        >
          Aceitar todos
        </Button>
      </div>
    </div>
  );
};

export default CookieConsent;
