import { createFileRoute } from "@tanstack/react-router";
import PintorCampoLargo from "@/pages/servicos/PintorCampoLargo";

export const Route = createFileRoute("/pintor-campo-largo")({
  component: PintorCampoLargo,
});
