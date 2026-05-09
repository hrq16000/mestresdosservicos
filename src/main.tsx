import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);

/**
 * Scroll-reveal global: marca toda <section> com [data-reveal] e revela
 * via IntersectionObserver. Roda uma vez no mount + reaplica em mudanças
 * de rota (MutationObserver no body). Respeita prefers-reduced-motion.
 */
if (typeof window !== "undefined") {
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
