import { createFileRoute } from "@tanstack/react-router";
import ConsertoMaquinaLavarColombo from "@/pages/equipamentos/ConsertoMaquinaLavarColombo";

export const Route = createFileRoute("/conserto-maquina-de-lavar-colombo")({
  component: ConsertoMaquinaLavarColombo,
});
