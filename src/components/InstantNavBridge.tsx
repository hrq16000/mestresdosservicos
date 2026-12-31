import { useEffect } from "react";
import { useNavigate } from "@/lib/router-compat";
import { installInstantNav } from "@/lib/instantNav";

// Link-intent prefetch stays enabled. Do not import other routes during the
// initial hydration: on mobile those six unrelated chunks compete with the Home route.
// A real pointer/focus/touch/click warms only the chosen destination.

const InstantNavBridge = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.__instantNavigate = (to: string) => navigate(to);
    installInstantNav();
    return () => {
      if (window.__instantNavigate) delete window.__instantNavigate;
    };
  }, [navigate]);

  return null;
};

export default InstantNavBridge;