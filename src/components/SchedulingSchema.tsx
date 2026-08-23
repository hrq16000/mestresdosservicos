import { useEffect } from "react";
import { useLocation } from "@/lib/router-compat";
import { NAP } from "@/data/nap";

/**
 * Schema global de agendamento + BreadcrumbList de fallback.
 *
 * 1) ReserveAction: sinaliza que a página oferece triagem/agendamento online
 *    (deep link #agendamento), enriquecendo o resultado de busca.
 * 2) BreadcrumbList: só é emitido quando a rota NÃO possui um BreadcrumbList
 *    próprio (evita duplicidade nos templates que já emitem o seu).
 *
 * Ambos são injetados no <head> via DOM para não conflitar com o Helmet das
 * páginas e são removidos ao trocar de rota.
 */
const SITE = "https://www.mestredosservicos.com.br";

const titleize = (slug: string) =>
  slug
    .split("-")
    .filter(Boolean)
    .map((w) => (w.length <= 2 ? w : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(" ");

const SchedulingSchema = () => {
  const location = useLocation();

  useEffect(() => {
    if (typeof document === "undefined") return;
    const path = location.pathname;
    if (path.startsWith("/admin") || path.startsWith("/auth")) return;

    const nodes: HTMLScriptElement[] = [];
    const inject = (data: unknown, id: string) => {
      const el = document.createElement("script");
      el.type = "application/ld+json";
      el.dataset.mdsSchema = id;
      el.textContent = JSON.stringify(data);
      document.head.appendChild(el);
      nodes.push(el);
    };

    const url = `${SITE}${path}`;

    inject(
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": `${url}#agendamento`,
        url,
        potentialAction: {
          "@type": "ReserveAction",
          name: "Agendar triagem online",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${url}#agendamento`,
            actionPlatform: [
              "http://schema.org/DesktopWebPlatform",
              "http://schema.org/MobileWebPlatform",
            ],
          },
          result: {
            "@type": "Reservation",
            name: "Triagem e agendamento de atendimento técnico",
            provider: { "@type": "LocalBusiness", name: NAP.name, url: SITE },
          },
        },
      },
      "reserve-action",
    );

    // BreadcrumbList de fallback (apenas se a página não tiver o seu).
    // Espera o Helmet da página montar o próprio BreadcrumbList antes de decidir.
    const raf = window.setTimeout(() => {
      const hasOwn = Array.from(
        document.querySelectorAll<HTMLScriptElement>('script[type="application/ld+json"]'),
      ).some(
        (s) =>
          s.dataset.mdsSchema !== "breadcrumb-fallback" &&
          (s.textContent || "").includes('"BreadcrumbList"'),
      );
      if (hasOwn || path === "/") return;

      const segments = path.split("/").filter(Boolean);
      if (!segments.length) return;
      const itemListElement = [
        { "@type": "ListItem", position: 1, name: "Início", item: SITE },
        ...segments.map((seg, i) => ({
          "@type": "ListItem",
          position: i + 2,
          name: titleize(seg),
          item: `${SITE}/${segments.slice(0, i + 1).join("/")}`,
        })),
      ];
      inject(
        { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement },
        "breadcrumb-fallback",
      );
    }, 1500);

    return () => {
      window.clearTimeout(raf);
      nodes.forEach((n) => n.remove());
    };
  }, [location.pathname]);

  return null;
};

export default SchedulingSchema;
