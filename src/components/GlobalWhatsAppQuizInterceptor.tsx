import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import WhatsAppQuizDialog from "./LazyWhatsAppQuizDialog";
import { trackWhatsApp, trackQuizOpen } from "@/lib/track";
import { detectByIP, getUserLocation } from "@/lib/userLocation";
import { logLocationConsent } from "@/lib/locationConsent";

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
// Áreas administrativas, autenticação e páginas explícitas de Contato/Suporte
// ficam de fora — usuário pediu exceção para essas, pois já têm fluxo guiado próprio.
const EXCLUDED_PREFIXES = ["/admin", "/auth", "/contato", "/suporte", "/suporte-tecnico"];
const EXCLUDED_PATTERNS: RegExp[] = [/^\/suporte(-|\/|$)/i];

const isExcludedRoute = (pathname: string) => {
  if (EXCLUDED_PREFIXES.some((p) => pathname === p || pathname.startsWith(p + "/"))) return true;
  if (EXCLUDED_PATTERNS.some((rx) => rx.test(pathname))) return true;
  return false;
};

/**
 * Âncoras que abrem a triagem diretamente (deep-link de agendamento).
 * Permite divulgar links como https://.../informatica-curitiba#agendamento
 * em Google Business Profile, anúncios e assinaturas de e-mail.
 */
const SCHEDULING_HASHES = new Set(["#agendamento", "#triagem", "#orcamento", "#whatsapp"]);

// Variações do número que devem ser ocultadas globalmente do DOM visível.
const PHONE_PATTERNS: RegExp[] = [
  /\(?41\)?\s*9?\s*9745[-\s.]?2053/g,
  /\+?55\s*41\s*9?\s*9745[-\s.]?2053/g,
  /5541997452053/g,
];

// Rótulos órfãos que ficam pendurados após remover o número.
const ORPHAN_LABEL = /(?:^|\s)(telefone|tel\.?|fone|ligar|ligue|whatsapp|wpp|zap|whats)\s*[:\-–]?\s*$/gi;

const scrubVisiblePhones = (root: Node) => {
  try {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => {
        const parent = (n as Text).parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        const tag = parent.tagName;
        if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT") return NodeFilter.FILTER_REJECT;
        const text = (n as Text).nodeValue || "";
        if (!text.trim()) return NodeFilter.FILTER_REJECT;
        return PHONE_PATTERNS.some((rx) => { rx.lastIndex = 0; return rx.test(text); })
          ? NodeFilter.FILTER_ACCEPT
          : NodeFilter.FILTER_REJECT;
      },
    });
    const matches: Text[] = [];
    let node: Node | null = walker.nextNode();
    while (node) {
      matches.push(node as Text);
      node = walker.nextNode();
    }
    matches.forEach((t) => {
      let v = t.nodeValue || "";
      PHONE_PATTERNS.forEach((rx) => { v = v.replace(rx, ""); });
      // Limpa separadores residuais (ex.: "Telefone: " sozinho).
      v = v
        .replace(/\s{2,}/g, " ")
        .replace(ORPHAN_LABEL, "")
        .replace(/[•·|–\-,/]\s*$/g, "")
        .replace(/^\s*[•·|–\-,/]\s*/g, "")
        .trim();
      t.nodeValue = v;
    });

    // Esconde links/botões que ficaram completamente vazios após o scrub
    // (ex.: <a href="tel:..."><Phone/>WhatsApp</a> com só o ícone restante).
    try {
      const candidates = (root as Element).querySelectorAll?.(
        'a[href^="tel:"], a[href*="wa.me"], a[href*="api.whatsapp.com"]'
      );
      candidates?.forEach((el) => {
        const txt = (el.textContent || "").replace(/\s+/g, "").trim();
        if (!txt) {
          // Se o link ficou só com ícone e sem rótulo legível, dá um aria-label coerente.
          if (!el.getAttribute("aria-label")) {
            el.setAttribute("aria-label", "Solicitar atendimento via quiz");
          }
        }
      });
    } catch {}
  } catch {}
};

const GlobalWhatsAppQuizInterceptor = () => {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  // Geolocalização silenciosa por IP (uma vez por sessão / dispositivo).
  useEffect(() => {
    const cached = getUserLocation();
    if (cached?.city) return; // já temos algo (manual/gps/ip anterior)
    const t = setTimeout(() => {
      detectByIP()
        .then((r) => {
          if (r) {
            logLocationConsent({
              source: "ip",
              provider: r.provider,
              city: r.city,
              region: r.region,
              country: r.country,
              consent: false,
            });
          } else {
            logLocationConsent({ source: "error", provider: "ip-cascade", consent: false });
          }
        })
        .catch(() => {
          logLocationConsent({ source: "error", provider: "ip-cascade", consent: false });
        });
    }, 800);
    return () => clearTimeout(t);
  }, []);

  // Scrubber: oculta o telefone visível em todo o DOM (cobre páginas legadas).
  useEffect(() => {
    const run = () => scrubVisiblePhones(document.body);
    run();
    const obs = new MutationObserver(() => run());
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
    return () => obs.disconnect();
  }, [location.pathname]);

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
      // Deep-link de agendamento (#agendamento, #triagem…): abre a triagem em popup.
      const hashOnly = href.startsWith("#") ? href.toLowerCase() : "";
      if (hashOnly && SCHEDULING_HASHES.has(hashOnly)) {
        e.preventDefault();
        trackQuizOpen({ surface: "scheduling_anchor", label: hashOnly });
        setOpen(true);
        return;
      }
      const isWa = /https?:\/\/(wa\.me|api\.whatsapp\.com)/i.test(href);
      const isTel = /^tel:/i.test(href);
      if (!isWa && !isTel) return;

      // Apenas o n\u00famero principal do escrit\u00f3rio dispara o quiz.
      // Liga\u00e7\u00f5es para n\u00fameros espec\u00edficos de leads (admin) j\u00e1 est\u00e3o em rota excluda.
      e.preventDefault();
      e.stopPropagation();

      trackWhatsApp({
        surface: isTel ? "global_intercept_tel" : "global_intercept",
        label: anchor.textContent?.trim().slice(0, 60),
      });
      trackQuizOpen({ surface: isTel ? "global_intercept_tel" : "global_intercept" });
      setOpen(true);
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [location.pathname]);

  // Evento global para abrir o quiz de qualquer parte do código
  // (substitui chamadas window.open(wa.me...) que escapam ao listener de click).
  useEffect(() => {
    const onOpen = () => {
      trackQuizOpen({ surface: "global_event" });
      setOpen(true);
    };
    window.addEventListener("mds-open-quiz", onOpen);
    return () => window.removeEventListener("mds-open-quiz", onOpen);
  }, []);

  // Deep-link direto por URL: /qualquer-rota#agendamento abre a triagem no load
  // e também quando o hash muda durante a navegação.
  useEffect(() => {
    const openFromHash = () => {
      const hash = (window.location.hash || "").toLowerCase();
      if (!SCHEDULING_HASHES.has(hash)) return;
      trackQuizOpen({ surface: "scheduling_deeplink", label: hash });
      setOpen(true);
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [location.pathname]);

  return (
    <WhatsAppQuizDialog
      open={open}
      onOpenChange={setOpen}
    />
  );
};

export default GlobalWhatsAppQuizInterceptor;