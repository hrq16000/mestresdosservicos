import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { initWebVitals } from "./lib/webVitals";
import { initErrorMonitor } from "./lib/errorMonitor";
import { initSentry } from "./lib/sentry";

// Monitoramento global de erros (window/promise/blank-screen) antes do render
initErrorMonitor();

// Sentry: depende de DSN e n\u00e3o \u00e9 cr\u00edtico para a primeira dobra \u2192 idle.
const ric =
  (window as unknown as { requestIdleCallback?: (cb: () => void) => number })
    .requestIdleCallback || ((cb: () => void) => setTimeout(cb, 250));
ric(() => initSentry());

/**
 * Recupera\u00e7\u00e3o de chunks inv\u00e1lidos ap\u00f3s deploy novo.
 * Quando o servidor invalida os JS antigos, qualquer rota lazy lan\u00e7a
 * `vite:preloadError` / `ChunkLoadError`. Recarregamos a p\u00e1gina UMA \u00fanica vez
 * (flag em sessionStorage) para baixar os assets novos sem entrar em loop.
 */
const RELOAD_FLAG = "__chunk_reloaded__";
const onChunkError = (err?: unknown) => {
  const msg = err instanceof Error ? err.message : String(err ?? "");
  if (!/chunk|preload|dynamic|importing/i.test(msg)) return;
  if (sessionStorage.getItem(RELOAD_FLAG)) return;
  sessionStorage.setItem(RELOAD_FLAG, "1");
  window.location.reload();
};
window.addEventListener("vite:preloadError", (e: Event) => {
  e.preventDefault();
  onChunkError((e as unknown as { payload?: unknown }).payload);
});
window.addEventListener("error", (e) => {
  if (e?.error?.name === "ChunkLoadError") onChunkError(e.error);
});
// Limpa o flag ap\u00f3s carga bem-sucedida
window.addEventListener("load", () => {
  setTimeout(() => sessionStorage.removeItem(RELOAD_FLAG), 2000);
});

createRoot(document.getElementById("root")!).render(<App />);

// Coleta CLS/LCP por rota — n\u00e3o cr\u00edtico, adia para idle.
ric(() => initWebVitals());

/**
 * Scroll-reveal global: marca toda <section> com [data-reveal] e revela
 * via IntersectionObserver. Roda uma vez no mount + reaplica em mudanças
 * de rota (MutationObserver no body). Respeita prefers-reduced-motion.
 */
if (typeof window !== "undefined") {
  // Aplica classes de rota no <body> para CSS global (reduced-motion + home flatten)
  const applyRouteClass = () => {
    const p = window.location.pathname;
    const b = document.body;
    b.classList.toggle("route-admin", p.startsWith("/admin"));
    b.classList.toggle("route-local", p.startsWith("/local"));
    b.classList.toggle("route-home", p === "/" || p === "/index");
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyRouteClass, { once: true });
  } else {
    applyRouteClass();
  }
  // Reaplica em mudanças de rota (SPA via pushState/popstate)
  const _push = history.pushState;
  history.pushState = function (...args) {
    const r = _push.apply(this, args as Parameters<typeof history.pushState>);
    queueMicrotask(applyRouteClass);
    return r;
  };
  window.addEventListener("popstate", applyRouteClass);

  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  if (!reduced) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-revealed");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    const tag = (root: ParentNode) => {
      // Não aplica scroll-reveal em rotas administrativas (UX/operacional)
      if (window.location.pathname.startsWith("/admin")) return;
      // Não aplica scroll-reveal em páginas de bairro×serviço (/local)
      // — prioriza LCP/CLS estáveis para SEO local.
      if (window.location.pathname.startsWith("/local")) return;
      root.querySelectorAll<HTMLElement>("section:not([data-reveal])").forEach((el) => {
        // Skip se estiver dentro de áreas críticas/admin marcadas com data-no-reveal
        if (el.closest("[data-no-reveal]")) return;
        el.setAttribute("data-reveal", "");
        io.observe(el);
      });
    };

    const start = () => {
      tag(document);
      const mo = new MutationObserver((mutations) => {
        for (const m of mutations) {
          m.addedNodes.forEach((n) => {
            if (n.nodeType === 1) tag(n as HTMLElement);
          });
        }
      });
      mo.observe(document.body, { childList: true, subtree: true });
    };

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", start, { once: true });
    } else {
      start();
    }
  }
}
