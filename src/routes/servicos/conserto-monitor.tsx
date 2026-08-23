import { createFileRoute } from "@tanstack/react-router";
import ConsertoMonitor from "@/pages/servicos/ConsertoMonitor";

export const Route = createFileRoute("/servicos/conserto-monitor")({
  component: ConsertoMonitor,
});
