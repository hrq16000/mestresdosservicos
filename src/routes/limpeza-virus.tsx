import { createFileRoute } from "@tanstack/react-router";
import LimpezaVirus from "@/pages/servicos/LimpezaVirus";

export const Route = createFileRoute("/limpeza-virus")({
  component: LimpezaVirus,
});
