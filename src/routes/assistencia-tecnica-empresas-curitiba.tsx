import { createFileRoute } from "@tanstack/react-router";
import AssistenciaTecnicaEmpresas from "@/pages/servicos/AssistenciaTecnicaEmpresas";

export const Route = createFileRoute("/assistencia-tecnica-empresas-curitiba")({
  component: AssistenciaTecnicaEmpresas,
});
