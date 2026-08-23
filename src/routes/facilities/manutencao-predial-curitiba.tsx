import { createFileRoute } from "@tanstack/react-router";
import ManutencaoPredialCuritiba from "@/pages/facilities/ManutencaoPredialCuritiba";

export const Route = createFileRoute("/facilities/manutencao-predial-curitiba")({
  component: ManutencaoPredialCuritiba,
});
