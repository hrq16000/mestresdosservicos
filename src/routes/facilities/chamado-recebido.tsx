import { createFileRoute } from "@tanstack/react-router";
import ChamadoRecebido from "@/pages/facilities/ChamadoRecebido";

export const Route = createFileRoute("/facilities/chamado-recebido")({
  component: ChamadoRecebido,
});
