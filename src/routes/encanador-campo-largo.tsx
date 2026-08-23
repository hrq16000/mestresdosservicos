import { createFileRoute } from "@tanstack/react-router";
import EncanadorCampoLargo from "@/pages/servicos/EncanadorCampoLargo";

export const Route = createFileRoute("/encanador-campo-largo")({
  component: EncanadorCampoLargo,
});
