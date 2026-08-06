import { useEffect } from "react";
import { useLocation } from "react-router-dom";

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
const CanonicalManager = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    if (typeof document === "undefined") return;

    const sync = () => {
      const links = Array.from(
        document.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]')
      );
      const fromHelmet = links.find((l) => l.getAttribute("data-rh") === "true");

      if (fromHelmet) {
        links.forEach((l) => l !== fromHelmet && l.remove());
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

    // Roda após o flush do Helmet (que ocorre em efeito da mesma árvore).
    sync();
    const t = window.setTimeout(sync, 0);
    const t2 = window.setTimeout(sync, 120);
    return () => {
      window.clearTimeout(t);
      window.clearTimeout(t2);
    };
  }, [pathname]);

  return null;
};

export default CanonicalManager;
