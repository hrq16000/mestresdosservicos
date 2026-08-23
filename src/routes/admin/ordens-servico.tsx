import { createFileRoute } from "@tanstack/react-router";
import OrdensServicoPanel from "@/pages/admin/OrdensServicoPanel";

export const Route = createFileRoute("/admin/ordens-servico")({
  component: OrdensServicoPanel,
});
