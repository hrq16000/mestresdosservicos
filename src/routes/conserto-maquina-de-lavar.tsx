import { createFileRoute } from "@tanstack/react-router";
import ConsertoMaquinaLavar from "@/pages/equipamentos/ConsertoMaquinaLavar";

export const Route = createFileRoute("/conserto-maquina-de-lavar")({
  component: ConsertoMaquinaLavar,
});
