import { createFileRoute } from "@tanstack/react-router";
import CentroCuritibaB from "@/pages/bairros/CentroCuritiba";

export const Route = createFileRoute("/bairro/centro-curitiba")({
  component: CentroCuritibaB,
});
