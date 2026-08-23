import { createFileRoute } from "@tanstack/react-router";
import SuporteTecnico from "@/pages/servicos/SuporteTecnico";

export const Route = createFileRoute("/suporte-tecnico")({
  component: SuporteTecnico,
});
