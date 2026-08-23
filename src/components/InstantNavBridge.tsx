import { useEffect } from "react";
import { useNavigate } from "@/lib/router-compat";
import { prewarmTopRoutes } from "@/lib/warmRoute";
import { installInstantNav } from "@/lib/instantNav";

// Mount-only bridge: exp\u00f5e navigate() do React Router em window.__instantNavigate
// para o handler global em src/lib/instantNav.ts. Tamb\u00e9m dispara o pr\u00e9-aquecimento
// das rotas top ap\u00f3s 40ms (n\u00e3o atrapalha LCP da primeira dobra).

const InstantNavBridge = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.__instantNavigate = (to: string) => navigate(to);
    installInstantNav();
    const t = window.setTimeout(() => prewarmTopRoutes(), 40);
    return () => {
      window.clearTimeout(t);
      if (window.__instantNavigate) delete window.__instantNavigate;
    };
  }, [navigate]);

  return null;
};

export default InstantNavBridge;