import { createFileRoute } from "@tanstack/react-router";
import CentroPinhaisB from "@/pages/bairros/CentroPinhais";

export const Route = createFileRoute("/bairro/centro-pinhais")({
  component: CentroPinhaisB,
});
