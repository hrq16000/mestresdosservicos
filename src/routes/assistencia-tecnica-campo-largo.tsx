import { createFileRoute } from "@tanstack/react-router";
import AssistenciaTecnicaCampoLargo from "@/pages/servicos/AssistenciaTecnicaCampoLargo";

export const Route = createFileRoute("/assistencia-tecnica-campo-largo")({
  component: AssistenciaTecnicaCampoLargo,
});
