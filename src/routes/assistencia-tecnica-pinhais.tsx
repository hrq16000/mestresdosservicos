import { createFileRoute } from "@tanstack/react-router";
import AssistenciaTecnicaPinhais from "@/pages/servicos/AssistenciaTecnicaPinhais";

export const Route = createFileRoute("/assistencia-tecnica-pinhais")({
  component: AssistenciaTecnicaPinhais,
});
