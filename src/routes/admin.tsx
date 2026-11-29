import { Outlet, createFileRoute, useLocation } from "@tanstack/react-router";
import AdminPanel from "@/pages/AdminPanel";

/**
 * /admin é simultaneamente o dashboard e o layout pai das subrotas.
 * O dashboard só deve renderizar na rota exata; em /admin/* o Outlet entrega
 * o módulo filho (leads, métricas, OS, SEO etc.) sem aninhar o AdminPanel.
 */
const AdminRouteLayout = () => {
  const pathname = useLocation({ select: (location) => location.pathname });
  const isAdminIndex = pathname === "/admin" || pathname === "/admin/";

  return isAdminIndex ? <AdminPanel /> : <Outlet />;
};

export const Route = createFileRoute("/admin")({
  component: AdminRouteLayout,
});
