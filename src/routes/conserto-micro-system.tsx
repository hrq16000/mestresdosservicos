import { createFileRoute } from "@tanstack/react-router";
import ConsertoMicroSystem from "@/pages/equipamentos/ConsertoMicroSystem";

export const Route = createFileRoute("/conserto-micro-system")({
  component: ConsertoMicroSystem,
});
