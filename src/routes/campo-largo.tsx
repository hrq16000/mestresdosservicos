import { createFileRoute } from "@tanstack/react-router";
import CampoLargo from "@/pages/CampoLargo";

export const Route = createFileRoute("/campo-largo")({
  component: CampoLargo,
});
