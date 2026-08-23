import { createFileRoute } from "@tanstack/react-router";
import ManutencaoNotebook from "@/pages/servicos/ManutencaoNotebook";

export const Route = createFileRoute("/manutencao-notebook")({
  component: ManutencaoNotebook,
});
