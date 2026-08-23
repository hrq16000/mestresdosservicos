import { createFileRoute } from "@tanstack/react-router";
import MetricasPanel from "@/pages/admin/MetricasPanel";

export const Route = createFileRoute("/admin/metricas")({
  component: MetricasPanel,
});
