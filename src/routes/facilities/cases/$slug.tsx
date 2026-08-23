import { createFileRoute } from "@tanstack/react-router";
import CasoDetalhe from "@/pages/facilities/CasoDetalhe";

export const Route = createFileRoute("/facilities/cases/$slug")({
  component: CasoDetalhe,
});
