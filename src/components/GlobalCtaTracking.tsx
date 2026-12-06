import { useEffect } from "react";
import { trackPhone, trackWhatsApp } from "@/lib/track";
import { captureUtms } from "@/lib/utm";

/**
 * Rastreamento global (GA4/dataLayer) de cliques em WhatsApp e telefone.
 * Usa um listener em captura no document, então cobre TODAS as páginas e
 * todos os botões/links — inclusive os renderizados dinamicamente.
 * Só dispara uma vez por clique: CTAs que já chamam trackWhatsApp marcam o
 * evento com `data-cta-tracked`.
 */
const isWhatsApp = (href: string) =>
  /(?:wa\.me|api\.whatsapp\.com|web\.whatsapp\.com|whatsapp:)/i.test(href);

const GlobalCtaTracking = () => {
  useEffect(() => {
    // Persiste os UTMs da URL de entrada para que sigam anexados aos eventos.
    captureUtms();
    const onClick = (ev: MouseEvent) => {
      try {
        // O interceptor já registrou o clique contextual e abriu o funil.
        if (ev.defaultPrevented) return;
        const target = ev.target as HTMLElement | null;
        const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
        if (!anchor) return;
        const href = anchor.getAttribute("href") || "";
        const surface = anchor.dataset.ctaSurface || "auto_link";
        const label = (anchor.getAttribute("aria-label") || anchor.textContent || "").trim().slice(0, 80);

        if (href.startsWith("tel:")) {
          trackPhone({ label, surface, placement: anchor.dataset.ctaPlacement });
          return;
        }
        if (isWhatsApp(href)) {
          if (anchor.dataset.ctaTracked === "true") return;
          trackWhatsApp({ label, surface, placement: anchor.dataset.ctaPlacement });
        }
      } catch {
        /* nunca quebrar a UI por tracking */
      }
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true } as EventListenerOptions);
  }, []);

  return null;
};

export default GlobalCtaTracking;