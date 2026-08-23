import { createFileRoute } from "@tanstack/react-router";
import CFTVCampoLargoPage from "@/pages/servicos/CFTVCampoLargo";

export const Route = createFileRoute("/cftv-campo-largo")({
  component: CFTVCampoLargoPage,
});
