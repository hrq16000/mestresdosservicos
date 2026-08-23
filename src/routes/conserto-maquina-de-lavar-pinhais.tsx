import { createFileRoute } from "@tanstack/react-router";
import ConsertoMaquinaLavarPinhais from "@/pages/equipamentos/ConsertoMaquinaLavarPinhais";

export const Route = createFileRoute("/conserto-maquina-de-lavar-pinhais")({
  component: ConsertoMaquinaLavarPinhais,
});
