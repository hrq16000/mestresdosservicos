import { createFileRoute } from "@tanstack/react-router";
import AssistenciaTecnicaAraucaria from "@/pages/servicos/AssistenciaTecnicaAraucaria";

export const Route = createFileRoute("/assistencia-tecnica-araucaria")({
  component: AssistenciaTecnicaAraucaria,
});
