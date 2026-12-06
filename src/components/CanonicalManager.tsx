import { useEffect } from "react";
import { useLocation } from "@/lib/router-compat";
import { preferSsrCanonical } from "@/lib/ssr-canonical";

const SITE = "https://www.mestredosservicos.com.br";

/**
 * Garante exatamente UM <link rel="canonical"> no <head>.
 *
 * react-helmet-async não deduplica <link> por rel, então um canonical estático
 * no index.html conviveria com o canonical da rota — e o crawler leria o
 * primeiro (a home) em todas as páginas. Este componente:
 *  1. espera o flush do Helmet após a troca de rota;
 *  2. mantém o canonical declarado pela página (data-rh="true"), se existir;
 *  3. caso a rota não declare nenhum, cria um autorreferente pelo pathname.
 */
/** Normaliza para o host canônico com www (o mesmo anunciado no sitemap). */
const normalize = (href: string) => {
  try {
    const u = new URL(href, SITE);
    if (u.hostname === "mestredosservicos.com.br") u.hostname = "www.mestredosservicos.com.br";
    return u.toString().replace(/\/$/, u.pathname === "/" ? "/" : "");
  } catch {
    return href;
  }
};

const CanonicalManager = () => {
  const { pathname, search } = useLocation();

  useEffect(() => {
    if (typeof document === "undefined") return;

    const sync = () => {
      const links = Array.from(
        document.head.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]')
      );
      // HeadContent/RootShell é o proprietário do link SSR. Não removê-lo
      // imperativamente durante a hidratação ou navegação.
      if (preferSsrCanonical(links)) return;
      const fromHelmet = links.find((l) => l.getAttribute("data-rh") === "true");

      if (fromHelmet) {
        links.forEach((l) => l !== fromHelmet && l.remove());
        const normalized = normalize(fromHelmet.getAttribute("href") || "");
        if (normalized && fromHelmet.getAttribute("href") !== normalized) {
          fromHelmet.setAttribute("href", normalized);
        }
        return;
      }

      const path = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
      const href = `${SITE}${path === "/" ? "/" : path}`;
      const keep = links[0] ?? document.createElement("link");
      keep.setAttribute("rel", "canonical");
      keep.setAttribute("href", href);
      keep.setAttribute("data-canonical-fallback", "true");
      if (!keep.parentNode) document.head.appendChild(keep);
      links.slice(1).forEach((l) => l.remove());
    };

    // Roda após o flush do Helmet e observa reescritas tardias do <head>
    // (Helmet reinsere as tags de forma assíncrona após a troca de rota).
    sync();
    const observer = new MutationObserver(() => sync());
    observer.observe(document.head, { childList: true, subtree: false });
    const stop = window.setTimeout(() => observer.disconnect(), 4000);
    return () => {
      observer.disconnect();
      window.clearTimeout(stop);
    };
  }, [pathname, search]);

  return null;
};

export default CanonicalManager;
