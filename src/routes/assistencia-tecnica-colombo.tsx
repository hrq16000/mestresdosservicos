import { createFileRoute } from "@tanstack/react-router";
import AssistenciaTecnicaColombo from "@/pages/servicos/AssistenciaTecnicaColombo";

export const Route = createFileRoute("/assistencia-tecnica-colombo")({
  component: AssistenciaTecnicaColombo,
});
