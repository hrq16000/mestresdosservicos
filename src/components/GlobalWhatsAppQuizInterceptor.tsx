import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import WhatsAppQuizDialog from "./WhatsAppQuizDialog";
import { trackWhatsApp, trackQuizOpen } from "@/lib/track";

/**
 * Intercepta globalmente cliques em links do WhatsApp (wa.me / api.whatsapp.com)
 * e abre o quiz de 3 etapas (com aceite de Termos), garantindo padr\u00e3o de
 * service/city/neighborhood em todas as p\u00e1ginas.
 *
 * Exce\u00e7\u00f5es: p\u00e1ginas de Contato, Suporte e \u00e1rea administrativa, onde o
 * comportamento direto (abrir WhatsApp) deve ser preservado, e tamb\u00e9m
 * elementos marcados com data-no-quiz="true" (ex.: bot\u00f5es de admin que
 * ligam para o telefone de um lead espec\u00edfico).
 */
const EXCLUDED_PREFIXES = ["/contato", "/admin", "/auth"];
const EXCLUDED_PATTERNS = [/suporte/i];

const isExcludedRoute = (pathname: string) => {
  if (EXCLUDED_PREFIXES.some((p) => pathname === p || pathname.startsWith(p + "/"))) return true;
  if (EXCLUDED_PATTERNS.some((rx) => rx.test(pathname))) return true;
  return false;
};

const GlobalWhatsAppQuizInterceptor = () => {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented) return;
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (isExcludedRoute(location.pathname)) return;

      const target = e.target as HTMLElement | null;
      if (!target) return;
      const anchor = target.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;
      if (anchor.dataset.noQuiz === "true") return;
      if (anchor.closest("[data-no-quiz='true']")) return;

      const href = anchor.getAttribute("href") || "";
      const isWa = /https?:\/\/(wa\.me|api\.whatsapp\.com)/i.test(href);
      if (!isWa) return;

      // Apenas o n\u00famero principal do escrit\u00f3rio dispara o quiz.
      // Liga\u00e7\u00f5es para n\u00fameros espec\u00edficos de leads (admin) j\u00e1 est\u00e3o em rota excluda.
      e.preventDefault();
      e.stopPropagation();

      trackWhatsApp({ surface: "global_intercept", label: anchor.textContent?.trim().slice(0, 60) });
      trackQuizOpen({ surface: "global_intercept" });
      setOpen(true);
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [location.pathname]);

  return (
    <WhatsAppQuizDialog
      open={open}
      onOpenChange={setOpen}
    />
  );
};

export default GlobalWhatsAppQuizInterceptor;