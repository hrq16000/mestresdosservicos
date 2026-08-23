import { createFileRoute } from "@tanstack/react-router";
import ChamadoConsulta from "@/pages/ChamadoConsulta";

export const Route = createFileRoute("/chamado/consulta")({
  component: ChamadoConsulta,
});
