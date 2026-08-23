import { createFileRoute } from "@tanstack/react-router";
import PmocVerificar from "@/pages/facilities/PmocVerificar";

export const Route = createFileRoute("/pmoc/verificar")({
  component: PmocVerificar,
});
