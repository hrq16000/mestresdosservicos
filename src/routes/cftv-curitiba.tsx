import { createFileRoute } from "@tanstack/react-router";
import CFTVCuritibaPage from "@/pages/servicos/CFTVCuritiba";

export const Route = createFileRoute("/cftv-curitiba")({
  component: CFTVCuritibaPage,
});
