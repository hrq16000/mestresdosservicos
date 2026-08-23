import { createFileRoute } from "@tanstack/react-router";
import ConsertoMicroondas from "@/pages/equipamentos/ConsertoMicroondas";

export const Route = createFileRoute("/conserto-micro-ondas")({
  component: ConsertoMicroondas,
});
