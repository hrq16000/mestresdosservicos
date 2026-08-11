import { useEffect, useState } from "react";
import logo from "@/assets/logo.webp";

/**
 * RouteLoader — fallback visual id\u00eantico ao shell est\u00e1tico do index.html.
 * S\u00f3 aparece se a transi\u00e7\u00e3o ultrapassar `delayMs` (default 90ms),
 * evitando flicker em rotas pr\u00e9-aquecidas (warmRoute cache hit).
 */
const RouteLoader = ({ delayMs = 90 }: { delayMs?: number }) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setShow(true), delayMs);
    return () => clearTimeout(t);
  }, [delayMs]);

  if (!show) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="min-h-screen w-full flex items-center justify-center bg-hero"
      data-route-loader
    >
      <div className="flex flex-col items-center gap-4">
        <img
          src={logo}
          alt=""
          aria-hidden="true"
          width={72}
          height={72}
          decoding="async"
          className="route-loader-pulse rounded-xl shadow-lg"
        />
        <span className="text-sm text-white/80">Carregando…</span>
      </div>
    </div>
  );
};

export default RouteLoader;